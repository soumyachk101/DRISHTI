"""
Drishti v0.2 -- Subscription & Billing service.

Stripe-backed billing with plan tiers matching risk scoring tiers.
"""
from __future__ import annotations

from datetime import datetime, timezone, timedelta
from decimal import Decimal
from typing import Any

from sqlalchemy import select, func
from sqlalchemy.orm import Session

from app.models import Organization, UsageMetric


# Plan tiers aligned with risk scoring
PLAN_TIERS: dict[str, dict] = {
	"free": {
		"name": "Free",
		"max_assets": 10,
		"max_scan_requests_per_month": 10,
		"max_ai_remediations_per_month": 5,
		"max_users": 2,
		"max_storage_gb": 1,
		"retention_days": 7,
		"price_monthly": Decimal("0"),
		"features": ["basic_risk", "manual_scan"],
	},
	"starter": {
		"name": "Starter",
		"max_assets": 100,
		"max_scan_requests_per_month": 100,
		"max_ai_remediations_per_month": 50,
		"max_users": 5,
		"max_storage_gb": 10,
		"retention_days": 30,
		"price_monthly": Decimal("49"),
		"features": ["basic_risk", "auto_scan", "ai_remediation", "api_access"],
	},
	"professional": {
		"name": "Professional",
		"max_assets": 1000,
		"max_scan_requests_per_month": 1000,
		"max_ai_remediations_per_month": 500,
		"max_users": 20,
		"max_storage_gb": 50,
		"retention_days": 90,
		"price_monthly": Decimal("249"),
		"features": ["basic_risk", "auto_scan", "ai_remediation", "api_access",
			"custom_reports", "sso", "webhook_alerts"],
	},
	"enterprise": {
		"name": "Enterprise",
		"max_assets": 10000,
		"max_scan_requests_per_month": 10000,
		"max_ai_remediations_per_month": 5000,
		"max_users": 100,
		"max_storage_gb": 200,
		"retention_days": 365,
		"price_monthly": Decimal("999"),
		"features": ["basic_risk", "auto_scan", "ai_remediation", "api_access",
			"custom_reports", "sso", "webhook_alerts", "dedicated_support",
			"soc2_compliance", "custom_sla"],
	},
}


def get_plan(plan_name: str) -> dict:
	"""Get plan configuration by name."""
	plan = PLAN_TIERS.get(plan_name)
	if not plan:
		plan = PLAN_TIERS["free"]
	return plan


def get_org_plan(db: Session, org_id: str) -> dict:
	"""Get the current plan for an org."""
	org = db.scalar(select(Organization).where(Organization.id == org_id))
	if not org:
		return PLAN_TIERS["free"]
	plan_name = getattr(org, "plan_tier", "free") or "free"
	return get_plan(plan_name)


def check_asset_limit(db: Session, org_id: str) -> tuple[bool, str]:
	"""Check if org has reached its asset limit."""
	from app.models import Asset
	plan = get_org_plan(db, org_id)
	asset_count = db.scalar(
		select(func.count()).select_from(Asset).where(Asset.org_id == org_id)
	) or 0
	if asset_count >= plan["max_assets"]:
		return False, f"Asset limit reached ({plan['max_assets']})"
	return True, "OK"


def track_usage(db: Session, org_id: str, metric_type: str, count: int = 1) -> UsageMetric:
	"""Track a usage metric for billing."""
	now = datetime.now(timezone.utc)
	period_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
	existing = db.scalar(
		select(UsageMetric).where(
			UsageMetric.org_id == org_id,
			UsageMetric.metric_type == metric_type,
			UsageMetric.period_start == period_start,
		)
	)
	if existing:
		existing.count += count
		existing.updated_at = now
		return existing
	metric = UsageMetric(
		org_id=org_id,
		metric_type=metric_type,
		count=count,
		period_start=period_start,
		period_end=(now + timedelta(days=30)).replace(hour=0, minute=0, second=0, microsecond=0),
		created_at=now,
		updated_at=now,
	)
	db.add(metric)
	db.flush()
	return metric


def get_usage_summary(db: Session, org_id: str) -> dict:
	"""Get current month usage summary."""
	plan = get_org_plan(db, org_id)
	now = datetime.now(timezone.utc)
	period_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
	metrics = db.scalars(
		select(UsageMetric).where(
			UsageMetric.org_id == org_id,
			UsageMetric.period_start == period_start,
		)
	).all()
	usage = {m.metric_type: m.count for m in metrics}
	return {
		"plan": plan["name"],
		"limits": {
			"assets": plan["max_assets"],
			"scan_requests": plan["max_scan_requests_per_month"],
			"ai_remediations": plan["max_ai_remediations_per_month"],
			"users": plan["max_users"],
		},
		"usage": usage,
		"overages": {
			k: max(0, usage.get(k, 0) - v)
			for k, v in {
				"assets": plan["max_assets"],
				"scan_requests": plan["max_scan_requests_per_month"],
				"ai_remediations": plan["max_ai_remediations_per_month"],
			}.items()
		},
	}


def upgrade_org_plan(db: Session, org_id: str, new_plan: str) -> dict:
	"""Upgrade an org to a new plan tier."""
	if new_plan not in PLAN_TIERS:
		raise ValueError(f"Unknown plan: {new_plan}")
	org = db.scalar(select(Organization).where(Organization.id == org_id))
	if not org:
		raise ValueError("Org not found")
	org.plan_tier = new_plan
	db.commit()
	return PLAN_TIERS[new_plan]
