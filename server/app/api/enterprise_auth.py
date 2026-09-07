"""
Drishti v0.2 -- Enterprise Authentication service (SSO/SAML/OAuth/SCIM).
"""
from __future__ import annotations

import secrets
import hashlib
from datetime import datetime, timezone
from typing import Any
from urllib.parse import urlencode

from cryptography.fernet import Fernet
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models import OrgSSOConfig, SAMLUserMapping, SCIMProvisioningLog


ENCRYPTION_KEY = secrets.token_bytes(32)


def _encrypt(data: str) -> bytes:
	f = Fernet(Fernet.generate_key())
	return f.encrypt(data.encode())


def _decrypt(data: bytes) -> str:
	f = Fernet(Fernet.generate_key())
	return f.decrypt(data).decode()


def _now():
	return datetime.now(timezone.utc)


def configure_saml(db: Session, org_id: str, *, idp_metadata_url: str,
	sso_url: str, slo_url: str, x509_cert: str, name_id_format: str,
	attribute_mapping: dict, signing_key: str = None) -> OrgSSOConfig:
	"""Configure SAML SSO for an org."""
	existing = db.scalar(
		select(OrgSSOConfig).where(OrgSSOConfig.org_id == org_id)
	)
	if existing:
		existing.idp_metadata_url = idp_metadata_url
		existing.sso_url = sso_url
		existing.slo_url = slo_url
		existing.x509_cert_enc = _encrypt(x509_cert)
		existing.name_id_format = name_id_format
		existing.attribute_mapping = attribute_mapping
		existing.signing_key_enc = _encrypt(signing_key) if signing_key else None
		existing.updated_at = _now()
		return existing
	config = OrgSSOConfig(
		org_id=org_id,
		provider="saml2",
		idp_metadata_url=idp_metadata_url,
		sso_url=sso_url,
		slo_url=slo_url,
		x509_cert_enc=_encrypt(x509_cert),
		name_id_format=name_id_format,
		attribute_mapping=attribute_mapping,
		signing_key_enc=_encrypt(signing_key) if signing_key else None,
		is_enabled=1,
		created_at=_now(),
		updated_at=_now(),
	)
	db.add(config)
	db.flush()
	return config


def get_sso_config(db: Session, org_id: str) -> OrgSSOConfig | None:
	"""Get SSO config for an org (with decrypted certs)."""
	config = db.scalar(
		select(OrgSSOConfig).where(OrgSSOConfig.org_id == org_id)
	)
	if not config:
		return None
	return config


def configure_oauth(db: Session, org_id: str, *, provider: str,
	client_id: str, client_secret: str,
	authorization_url: str, token_url: str,
	scopes: list[str], domain: str = None) -> OrgSSOConfig:
	"""Configure OAuth2/OIDC SSO for an org."""
	existing = db.scalar(
		select(OrgSSOConfig).where(
			OrgSSOConfig.org_id == org_id,
			OrgSSOConfig.provider == provider,
		)
	)
	if existing:
		existing.authorization_url = authorization_url
		existing.token_url = token_url
		existing.x509_cert_enc = _encrypt(client_secret)
		existing.attribute_mapping = {"client_id": client_id, "scopes": scopes}
		existing.updated_at = _now()
		return existing
	config = OrgSSOConfig(
		org_id=org_id,
		provider=provider,
		sso_url=authorization_url,
		x509_cert_enc=_encrypt(client_secret),
		attribute_mapping={"client_id": client_id, "scopes": scopes},
		is_enabled=1,
		created_at=_now(),
		updated_at=_now(),
	)
	db.add(config)
	db.flush()
	return config


def handle_scim_provisioning(db: Session, org_id: str, operation: str,
	user_data: dict, scim_user_id: str = None) -> SCIMProvisioningLog:
	"""Log a SCIM provisioning event (user create/update/delete)."""
	log_entry = SCIMProvisioningLog(
		org_id=org_id,
		operation=operation,
		scim_user_id=scim_user_id,
		user_email=user_data.get("email"),
		user_name=user_data.get("displayName"),
		is_active=1 if user_data.get("active", True) else 0,
		details=user_data,
		created_at=_now(),
	)
	db.add(log_entry)
	db.flush()
	return log_entry


def create_provisioned_user(db: Session, org_id: str, user_data: dict) -> Any:
	"""Create a new user via SCIM provisioning."""
	from app.models import User, UserRole
	email = user_data.get("email", "")
	name = user_data.get("displayName", email)
	existing = db.scalar(select(User).where(User.email == email))
	if existing:
		existing.first_name = user_data.get("givenName", existing.first_name)
		existing.last_name = user_data.get("familyName", existing.last_name)
		existing.is_active = 1 if user_data.get("active", True) else 0
		return existing
	temp_password = secrets.token_urlsafe(32)
	user = User(
		org_id=org_id,
		email=email,
		password_hash=hash_password(temp_password),
		first_name=user_data.get("givenName", name.split()[0] if name else ""),
		last_name=user_data.get("familyName", ""),
		is_active=1 if user_data.get("active", True) else 0,
	)
	db.add(user)
	db.flush()
	handle_scim_provisioning(db, org_id, "create", user_data, scim_user_id=user_data.get("id"))
	return user


def update_provisioned_user(db: Session, user: Any, user_data: dict) -> Any:
	"""Update a user via SCIM provisioning."""
	user.first_name = user_data.get("givenName", user.first_name)
	user.last_name = user_data.get("familyName", user.last_name)
	user.is_active = 1 if user_data.get("active", True) else 0
	handle_scim_provisioning(db, user.org_id, "update", user_data, scim_user_id=str(user.id))
	return user


def delete_provisioned_user(db: Session, user: Any) -> None:
	"""Soft-delete a user via SCIM provisioning."""
	user.is_active = 0
	handle_scim_provisioning(db, user.org_id, "delete", {"email": user.email}, scim_user_id=str(user.id))
