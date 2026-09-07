"""
Drishti v0.2 — Enterprise audit log model.

Stores tamper-evident records of security-relevant actions:
authentication events, authorization changes, configuration modifications,
data access, API calls, and administrative actions.

The actor can be a user (by email/ID), a service account, or the system itself.
"""
from __future__ import annotations

from datetime import datetime
from typing import Any

from sqlalchemy import (
 CheckConstraint,
 Column,
 DateTime,
 ForeignKey,
 Index,
 Integer,
 JSON,
 String,
 Text,
)
from sqlalchemy.dialects.postgresql import INET, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base
from app.models.base import ts_col, utcnow, uuid_fk, uuid_pk


class AuditLog(Base):
 """Immutable audit trail for security-relevant actions."""

 __tablename__ = "audit_logs"
 __table_args__ = (
 CheckConstraint("severity IN ('info','warning','error','critical')"),
 CheckConstraint("result IN ('success','failure','denied')"),
 Index("ix_audit_logs_org_id", "org_id"),
 Index("ix_audit_logs_actor_id", "actor_id"),
 Index("ix_audit_logs_action", "action"),
 Index("ix_audit_logs_created_at", "created_at"),
 Index("ix_audit_logs_org_created", "org_id", "created_at"),
 )

 id: Mapped[str] = uuid_pk()
 org_id: Mapped[str] = uuid_fk("organizations.id", index=True)

 # Who performed the action
 actor_id: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
 actor_type: Mapped[str | None] = mapped_column(String(32), nullable=True) # user|service|system|api
 actor_email: Mapped[str | None] = mapped_column(String(255), nullable=True)

 # What happened
 action: Mapped[str] = mapped_column(String(128), index=True) # e.g. "user.login", "finding.resolved"
 category: Mapped[str] = mapped_column(String(32), index=True) # auth|access|config|data|admin|api
 severity: Mapped[str] = mapped_column(String(16), default="info")
 result: Mapped[str] = mapped_column(String(16), default="success")

 # Context
 resource_type: Mapped[str | None] = mapped_column(String(64), nullable=True) # asset|finding|user|org
 resource_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
 target_id: Mapped[str | None] = mapped_column(String(64), nullable=True) # acted-upon object

 # Network context
 ip_address: Mapped[str | None] = mapped_column(String(45), nullable=True) # IPv4/IPv6
 user_agent: Mapped[str | None] = mapped_column(String(512), nullable=True)

 # Flexible detail payload
 details: Mapped[dict[str, Any] | None] = mapped_column(JSON, nullable=True)

 # Error tracking
 error_message: Mapped[str | None] = mapped_column(Text, nullable=True)

 # Session tracking
 session_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
 request_id: Mapped[str | None] = mapped_column(String(32), nullable=True)

 created_at: Mapped[datetime] = ts_col(index=True)


# Compatibility shims for Alembic / tests that import from app.models
__all__ = ["AuditLog"]
