"""
Drishti v0.2 -- Billing and subscription models.
"""
from __future__ import annotations

from datetime import datetime
from enum import Enum as PyEnum
from typing import Any

from sqlalchemy import (
 Column,
 DateTime,
 Enum,
 ForeignKey,
 Integer,
 Numeric,
 String,
 Text,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base
from app.models.base import ts_col, utcnow, uuid_fk, uuid_pk


class PlanType(str, PyEnum):
 STARTER = "starter"
 PROFESSIONAL = "professional"
 ENTERPRISE = "enterprise"
 CUSTOM = "custom"


class SubscriptionStatus(str, PyEnum):
 ACTIVE = "active"
 TRIALING = "trialing"
 PAST_DUE = "past_due"
 CANCELED = "canceled"
 SUSPENDED = "suspended"


class Subscription(Base):
 """Organization subscription / billing record."""

 __tablename__ = "subscriptions"

 id: Mapped[str] = uuid_pk()
 org_id: Mapped[str] = mapped_column(String(36), ForeignKey("organizations.id", ondelete="CASCADE"), index=True)
 plan_type: Mapped[PlanType] = mapped_column(Enum(PlanType, name="plan_type"), default=PlanType.STARTER)
 status: Mapped[SubscriptionStatus] = mapped_column(Enum(SubscriptionStatus, name="subscription_status"), default=SubscriptionStatus.TRIALING)
 stripe_customer_id: Mapped[str | None] = mapped_column(String(128), nullable=True, index=True)
 stripe_subscription_id: Mapped[str | None] = mapped_column(String(128), nullable=True)
 current_period_start: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
 current_period_end: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
 cancel_at_period_end: Mapped[bool] = mapped_column(Integer, default=0)
 created_at: Mapped[datetime] = ts_col()
 updated_at: Mapped[datetime] = ts_col(onupdate=utcnow)


class UsageMetric(Base):
 """Tracked usage for billing calculations."""

 __tablename__ = "usage_metrics"

 id: Mapped[str] = uuid_pk()
 org_id: Mapped[str] = mapped_column(String(36), ForeignKey("organizations.id", ondelete="CASCADE"), index=True)
 metric_name: Mapped[str] = mapped_column(String(64)) # e.g. "scans", "api_calls", "assets", "ai_requests"
 quantity: Mapped[int] = mapped_column(Integer, default=0)
 period_start: Mapped[datetime] = mapped_column(DateTime)
 period_end: Mapped[datetime] = mapped_column(DateTime)
 created_at: Mapped[datetime] = ts_col()


class BillingInvoice(Base):
 """Stored invoice record."""

 __tablename__ = "billing_invoices"

 id: Mapped[str] = uuid_pk()
 org_id: Mapped[str] = mapped_column(String(36), ForeignKey("organizations.id", ondelete="CASCADE"), index=True)
 stripe_invoice_id: Mapped[str | None] = mapped_column(String(128), nullable=True)
 amount: Mapped[float] = mapped_column(Numeric(10, 2))
 currency: Mapped[str] = mapped_column(String(3), default="USD")
 status: Mapped[str] = mapped_column(String(32)) # "paid", "open", "void"
 invoice_pdf_url: Mapped[str | None] = mapped_column(Text, nullable=True)
 period_start: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
 period_end: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
 paid_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
 created_at: Mapped[datetime] = ts_col()


class FeatureFlag(Base):
 """Per-org feature flags for plan tiering."""

 __tablename__ = "feature_flags"

 id: Mapped[str] = uuid_pk()
 org_id: Mapped[str] = mapped_column(String(36), ForeignKey("organizations.id", ondelete="CASCADE"), index=True)
 feature_key: Mapped[str] = mapped_column(String(64))
 is_enabled: Mapped[bool] = mapped_column(Integer, default=0)
 expires_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
 created_at: Mapped[datetime] = ts_col()
 updated_at: Mapped[datetime] = ts_col(onupdate=utcnow)
