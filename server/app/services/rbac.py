"""
Drishti v0.2 -- Role-Based Access Control service.

Formal permission checking replacing the previous string-only role check.
"""
from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Permission, Role, RolePermission, User, UserRole


# Built-in permission definitions (idempotent seeding)
SYSTEM_PERMISSIONS: list[dict] = [
	{"resource": "assets", "action": "read", "description": "View assets"},
	{"resource": "assets", "action": "write", "description": "Create/edit assets"},
	{"resource": "assets", "action": "delete", "description": "Delete assets"},
	{"resource": "findings", "action": "read", "description": "View findings"},
	{"resource": "findings", "action": "write", "description": "Update finding status"},
	{"resource": "findings", "action": "remediate", "description": "Generate AI remediation"},
	{"resource": "users", "action": "read", "description": "View users"},
	{"resource": "users", "action": "write", "description": "Create/edit users"},
	{"resource": "users", "action": "delete", "description": "Delete users"},
	{"resource": "roles", "action": "read", "description": "View roles"},
	{"resource": "roles", "action": "write", "description": "Create/edit roles"},
	{"resource": "roles", "action": "delete", "description": "Delete roles"},
	{"resource": "org", "action": "read", "description": "View org settings"},
	{"resource": "org", "action": "write", "description": "Edit org settings"},
	{"resource": "scan", "action": "read", "description": "View scan results"},
	{"resource": "scan", "action": "write", "description": "Trigger scans"},
	{"resource": "reports", "action": "read", "description": "View reports"},
	{"resource": "reports", "action": "write", "description": "Export reports"},
	{"resource": "audit", "action": "read", "description": "View audit logs"},
	{"resource": "audit", "action": "export", "description": "Export audit logs"},
	{"resource": "ai", "action": "read", "description": "View AI analysis"},
	{"resource": "ai", "action": "write", "description": "Trigger AI analysis"},
	{"resource": "settings", "action": "read", "description": "View settings"},
	{"resource": "settings", "action": "write", "description": "Edit settings"},
]

SYSTEM_ROLES: dict[str, list[str]] = {
	"admin": [
		"assets:read", "assets:write", "assets:delete",
		"findings:read", "findings:write", "findings:remediate",
		"users:read", "users:write", "users:delete",
		"roles:read", "roles:write", "roles:delete",
		"org:read", "org:write",
		"scan:read", "scan:write",
		"reports:read", "reports:write",
		"audit:read", "audit:export",
		"ai:read", "ai:write",
		"settings:read", "settings:write",
	],
	"analyst": [
		"assets:read", "assets:write",
		"findings:read", "findings:write", "findings:remediate",
		"users:read",
		"scan:read", "scan:write",
		"reports:read", "reports:write",
		"audit:read",
		"ai:read", "ai:write",
	],
	"viewer": [
		"assets:read",
		"findings:read",
		"users:read",
		"scan:read",
		"reports:read",
		"audit:read",
		"ai:read",
	],
}


def seed_permissions(db: Session, org_id: str) -> None:
	"""Seed the built-in permissions and roles for an org."""
	for perm_data in SYSTEM_PERMISSIONS:
		existing = db.scalar(
			select(Permission).where(
				Permission.resource == perm_data["resource"],
				Permission.action == perm_data["action"],
			)
		)
		if not existing:
			perm = Permission(**perm_data)
			db.add(perm)
			db.flush()

	for role_name, perms in SYSTEM_ROLES.items():
		existing_role = db.scalar(
			select(Role).where(Role.org_id == org_id, Role.name == role_name)
		)
		if not existing_role:
			role = Role(org_id=org_id, name=role_name,
				description=f"Built-in {role_name} role", is_system=1)
			db.add(role)
			db.flush()
		else:
			role = existing_role

		for perm_str in perms:
			res, act = perm_str.split(":", 1)
			perm = db.scalar(select(Permission).where(
				Permission.resource == res, Permission.action == act))
			if not perm:
				continue
			existing_rp = db.scalar(
				select(RolePermission).where(
					RolePermission.role_id == role.id,
					RolePermission.permission_id == perm.id,
				)
			)
			if not existing_rp:
				rp = RolePermission(role_id=role.id, permission_id=perm.id)
				db.add(rp)


def get_user_permissions(db: Session, user_id: str, org_id: str) -> set[str]:
	"""Get all permission strings for a user in an org."""
	perms = db.scalars(
		select(Permission.resource, Permission.action)
		.join(RolePermission, RolePermission.permission_id == Permission.id)
		.join(Role, Role.id == RolePermission.role_id)
		.join(UserRole, UserRole.role_id == Role.id)
		.where(UserRole.user_id == user_id, UserRole.org_id == org_id)
		.distinct()
	).all()
	return {f"{r}:{a}" for r, a in perms}


def has_permission(db: Session, user_id: str, org_id: str,
	resource: str, action: str) -> bool:
	"""Check if a user has a specific permission."""
	required = f"{resource}:{action}"
	user_perms = get_user_permissions(db, user_id, org_id)
	if required in user_perms:
		return True
	return "admin" in user_perms


def assign_role(db: Session, user_id: str, role_id: str, org_id: str) -> UserRole:
	"""Assign a role to a user in an org."""
	existing = db.scalar(
		select(UserRole).where(
			UserRole.user_id == user_id,
			UserRole.role_id == role_id,
			UserRole.org_id == org_id,
		)
	)
	if existing:
		return existing
	ur = UserRole(user_id=user_id, role_id=role_id, org_id=org_id)
	db.add(ur)
	db.flush()
	return ur


def remove_role(db: Session, user_id: str, role_id: str, org_id: str) -> bool:
	"""Remove a role from a user."""
	existing = db.scalar(
		select(UserRole).where(
			UserRole.user_id == user_id,
			UserRole.role_id == role_id,
			UserRole.org_id == org_id,
		)
	)
	if existing:
		db.delete(existing)
		db.flush()
		return True
	return False


def list_roles(db: Session, org_id: str) -> list[Role]:
	"""List all roles for an org with their permissions."""
	return list(
		db.scalars(select(Role).where(Role.org_id == org_id).order_by(Role.name)).all()
	)
