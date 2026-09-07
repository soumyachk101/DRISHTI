"""
Drishti v0.2 -- Role-Based Access Control API.
"""
from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.core.deps import get_current_org, get_current_user, require_role
from app.db import get_db
from app.models import Permission, Role, RolePermission, User, UserRole
from app.services.audit import log_audit
from app.services.rbac import get_user_permissions, seed_permissions

router = APIRouter(prefix="/api/rbac", tags=["rbac"])


class RoleOut(BaseModel):
	id: str
	name: str
	description: str | None
	is_system: bool
	permissions: list[str]


class PermissionOut(BaseModel):
	resource: str
	action: str
	description: str | None


class UserRoleOut(BaseModel):
	user_id: str
	user_name: str | None
	user_email: str
	roles: list[RoleOut]


def _seed_if_needed(db: Session, org_id: str) -> None:
	seed_permissions(db, org_id)
	db.commit()


def _role_to_out(db: Session, role: Role) -> RoleOut:
	from app.models import RolePermission
	perms = []
	rps = db.scalars(select(RolePermission).where(RolePermission.role_id == role.id)).all()
	for rp in rps:
		perm = db.get(Permission, rp.permission_id)
		if perm:
			perms.append(f"{perm.resource}:{perm.action}")
	return RoleOut(
		id=role.id,
		name=role.name,
		description=role.description,
		is_system=bool(role.is_system),
		permissions=perms,
	)


@router.get("/permissions", response_model=list[PermissionOut])
def list_permissions(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst")),
):
	"""List all available permissions."""
	_seed_if_needed(db, org.id)
	perms = db.scalars(select(Permission).order_by(Permission.resource, Permission.action)).all()
	return [
		PermissionOut(resource=p.resource, action=p.action, description=p.description)
		for p in perms
	]


@router.get("/roles", response_model=list[RoleOut])
def list_roles(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst")),
):
	"""List all roles for the current org with their permissions."""
	_seed_if_needed(db, org.id)
	roles = db.scalars(select(Role).where(Role.org_id == org.id).order_by(Role.name)).all()
	return [_role_to_out(db, r) for r in roles]


@router.post("/roles", response_model=RoleOut)
def create_role(
	name: str,
	description: str = None,
	permission_ids: list[str] = None,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin")),
	request: Request = None,
):
	"""Create a new custom role."""
	_seed_if_needed(db, org.id)
	existing = db.scalar(select(Role).where(Role.org_id == org.id, Role.name == name))
	if existing:
		raise HTTPException(409, f"Role '{name}' already exists")
	role = Role(org_id=org.id, name=name, description=description, is_system=0)
	db.add(role)
	db.flush()
	if permission_ids:
		for pid in permission_ids:
			rp = RolePermission(role_id=role.id, permission_id=pid)
			db.add(rp)
	db.commit()
	log_audit(db, org_id=org.id, actor_id=current_user.id, action="role.create",
		category="rbac", resource_type="role", resource_id=role.id,
		ip_address=request.client.host if request else None)
	return _role_to_out(db, role)


@router.put("/roles/{role_id}", response_model=RoleOut)
def update_role(
	role_id: str,
	name: str = None,
	description: str = None,
	permission_ids: list[str] = None,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin")),
	request: Request = None,
):
	"""Update a custom role."""
	role = db.get(Role, role_id)
	if role.org_id != org.id:
		raise HTTPException(404, "Role not found")
	if role.is_system and name != role.name:
		raise HTTPException(400, "Cannot rename system roles")
	if name:
		role.name = name
	if description is not None:
		role.description = description
	if permission_ids is not None:
		db.execute(delete(RolePermission).where(RolePermission.role_id == role_id))
		for pid in permission_ids:
			rp = RolePermission(role_id=role_id, permission_id=pid)
			db.add(rp)
	db.commit()
	log_audit(db, org_id=org.id, actor_id=current_user.id, action="role.update",
		category="rbac", resource_type="role", resource_id=role_id,
		ip_address=request.client.host if request else None)
	return _role_to_out(db, role)


@router.delete("/roles/{role_id}")
def delete_role(
	role_id: str,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin")),
	request: Request = None,
):
	"""Delete a custom role."""
	role = db.get(Role, role_id)
	if role.org_id != org.id:
		raise HTTPException(404, "Role not found")
	if role.is_system:
		raise HTTPException(400, "Cannot delete system roles")
	db.delete(role)
	db.commit()
	log_audit(db, org_id=org.id, actor_id=current_user.id, action="role.delete",
		category="rbac", resource_type="role", resource_id=role_id,
		ip_address=request.client.host if request else None)
	return {"ok": True}


@router.get("/users/{user_id}/roles", response_model=UserRoleOut)
def get_user_roles(
	user_id: str,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst")),
):
	"""Get roles assigned to a user."""
	user = db.get(User, user_id)
	if user.org_id != org.id:
		raise HTTPException(404, "User not found")
	urs = db.scalars(
		select(UserRole).where(UserRole.user_id == user_id, UserRole.org_id == org.id)
	).all()
	roles = []
	for ur in urs:
		role = db.get(Role, ur.role_id)
		if role:
			roles.append(_role_to_out(db, role))
	perms = get_user_permissions(db, user_id, org.id)
	return UserRoleOut(
		user_id=user.id,
		user_name=f"{user.first_name or ''} {user.last_name or ''}".strip() or None,
		user_email=user.email,
		roles=roles,
	)


@router.post("/users/{user_id}/roles/{role_id}")
def assign_role_to_user(
	user_id: str,
	role_id: str,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin")),
	request: Request = None,
):
	"""Assign a role to a user."""
	user = db.get(User, user_id)
	role = db.get(Role, role_id)
	if user.org_id != org.id:
		raise HTTPException(404, "User not found")
	if role.org_id != org.id:
		raise HTTPException(404, "Role not found")
	from app.services.rbac import assign_role
	assign_role(db, user_id, role_id, org.id)
	db.commit()
	log_audit(db, org_id=org.id, actor_id=current_user.id, action="user.role.assign",
		category="rbac", resource_type="user", resource_id=user_id,
		details={"assigned_role": role.name},
		ip_address=request.client.host if request else None)
	return {"ok": True}


@router.delete("/users/{user_id}/roles/{role_id}")
def remove_role_from_user(
	user_id: str,
	role_id: str,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin")),
	request: Request = None,
):
	"""Remove a role from a user."""
	from app.services.rbac import remove_role
	remove_role(db, user_id, role_id, org.id)
	db.commit()
	log_audit(db, org_id=org.id, actor_id=current_user.id, action="user.role.remove",
		category="rbac", resource_type="user", resource_id=user_id,
		details={"removed_role": role_id},
		ip_address=request.client.host if request else None)
	return {"ok": True}


@router.get("/my-permissions", response_model=list[str])
def get_my_permissions(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(get_current_user),
):
	"""Get current user's permissions."""
	return sorted(get_user_permissions(db, current_user.id, org.id))
