"""
Drishti v0.2 -- Role-Based Access Control models.

Formal permission system replacing the previous string-only role check.
"""
from __future__ import annotations

from sqlalchemy import (
 CheckConstraint,
 Column,
 DateTime,
 ForeignKey,
 Integer,
 String,
 Text,
 UniqueConstraint,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from datetime import datetime

from app.db import Base
from app.models.base import ts_col, utcnow, uuid_fk, uuid_pk


class Role(Base):
 """Named role with a set of permissions."""

 __tablename__ = "roles"
 __table_args__ = (UniqueConstraint("org_id", "name"),)

 id: Mapped[str] = uuid_pk()
 org_id: Mapped[str] = uuid_fk("organizations.id", index=True)
 name: Mapped[str] = mapped_column(String(64))
 description: Mapped[str | None] = mapped_column(Text, nullable=True)
 is_system: Mapped[bool] = mapped_column(Integer, default=0) # 1 = built-in, not deletable
 permissions: Mapped[str | None] = mapped_column(Text, nullable=True) # JSON array of permission strings
 created_at: Mapped[datetime] = ts_col()
 updated_at: Mapped[datetime] = ts_col(onupdate=utcnow)


class Permission(Base):
 """Granular permission resource:action pairs."""

 __tablename__ = "permissions"
 __table_args__ = (UniqueConstraint("resource", "action"),)

 id: Mapped[str] = uuid_pk()
 resource: Mapped[str] = mapped_column(String(64)) # e.g. "assets", "findings", "users"
 action: Mapped[str] = mapped_column(String(32)) # e.g. "read", "write", "delete", "admin"
 description: Mapped[str | None] = mapped_column(Text, nullable=True)
 created_at: Mapped[datetime] = ts_col()


class RolePermission(Base):
 """Many-to-many: roles have many permissions."""

 __tablename__ = "role_permissions"
 __table_args__ = (UniqueConstraint("role_id", "permission_id"),)

 id: Mapped[str] = uuid_pk()
 role_id: Mapped[str] = uuid_fk("roles.id", index=True)
 permission_id: Mapped[str] = uuid_fk("permissions.id", index=True)
 created_at: Mapped[datetime] = ts_col()


class UserRole(Base):
 """Many-to-many: users have roles (per-org)."""

 __tablename__ = "user_roles"
 __table_args__ = (UniqueConstraint("user_id", "role_id", "org_id"),)

 id: Mapped[str] = uuid_pk()
 user_id: Mapped[str] = uuid_fk("users.id", index=True)
 role_id: Mapped[str] = uuid_fk("roles.id", index=True)
 org_id: Mapped[str] = uuid_fk("organizations.id", index=True)
 created_at: Mapped[datetime] = ts_col()
