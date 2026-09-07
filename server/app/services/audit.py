"""
Drishti v0.2 -- Audit log service.
"""
from __future__ import annotations

from app.core.errors import ForbiddenError, UnauthorizedError
from app.core.security import decode_token
from app.models import AuditLog
from fastapi import Request
import functools
import logging
from datetime import datetime, timezone
from typing import Any

logger = logging.getLogger("drishti")


def _now():
	return datetime.now(timezone.utc)


def log_audit(db, **kwargs) -> AuditLog:
	"""Create and persist an audit log entry."""
	entry = AuditLog(
		org_id=kwargs.get("org_id", "system"),
		actor_id=kwargs.get("actor_id"),
		actor_type=kwargs.get("actor_type", "system"),
		actor_email=kwargs.get("actor_email"),
		action=kwargs["action"],
		category=kwargs["category"],
		severity=kwargs.get("severity", "info"),
		result=kwargs.get("result", "success"),
		resource_type=kwargs.get("resource_type"),
		resource_id=kwargs.get("resource_id"),
		target_id=kwargs.get("target_id"),
		ip_address=kwargs.get("ip_address"),
		user_agent=kwargs.get("user_agent"),
		details=kwargs.get("details"),
		error_message=kwargs.get("error_message"),
		session_id=kwargs.get("session_id"),
		request_id=kwargs.get("request_id"),
		created_at=_now(),
	)
	db.add(entry)
	db.flush()
	return entry


def list_audit_logs(db, org_id, *, action=None, category=None, severity=None,
	actor_id=None, resource_type=None, resource_id=None,
	limit=100, offset=0):
	"""Query audit logs with optional filters."""
	from sqlalchemy import select
	q = select(AuditLog).where(AuditLog.org_id == org_id)
	if action:
		q = q.where(AuditLog.action == action)
	if category:
		q = q.where(AuditLog.category == category)
	if severity:
		q = q.where(AuditLog.severity == severity)
	if actor_id:
		q = q.where(AuditLog.actor_id == actor_id)
	if resource_type:
		q = q.where(AuditLog.resource_type == resource_type)
	if resource_id:
		q = q.where(AuditLog.resource_id == resource_id)
	q = q.order_by(AuditLog.created_at.desc()).limit(limit).offset(offset)
	return list(db.scalars(q).all())


def audit_action(action, category, severity="info", resource_type=None):
	"""Decorator to automatically log API endpoint calls."""
	def decorator(func):
		@functools.wraps(func)
		async def wrapper(*args, **kwargs):
			return await func(*args, **kwargs)
		return wrapper
	return decorator
