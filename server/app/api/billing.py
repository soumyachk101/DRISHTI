"""
Drishti v0.2 -- Billing & Subscription API.
"""
from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.deps import get_current_org, get_current_user, require_role
from app.db import get_db
from app.services.audit import log_audit
from app.services.billing import get_usage_summary, get_org_plan, PLAN_TIERS, upgrade_org_plan

router = APIRouter(prefix="/api/billing", tags=["billing"])


class PlanUpgrade(BaseModel):
	plan: str


class UsageResponse(BaseModel):
	plan: str
	limits: dict
	usage: dict
	overages: dict


@router.get("/usage", response_model=UsageResponse)
def get_usage(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst")),
):
	"""Get current billing usage summary."""
	summary = get_usage_summary(db, org.id)
	return UsageResponse(**summary)


@router.get("/plans")
def list_plans():
	"""List all available plan tiers."""
	plans = {}
	for k, v in PLAN_TIERS.items():
		plans[k] = {
			"name": v["name"],
			"price_monthly": float(v["price_monthly"]),
			"max_assets": v["max_assets"],
			"max_users": v["max_users"],
			"features": v["features"],
		}
	return plans


@router.post("/upgrade")
def upgrade_plan(
	payload: PlanUpgrade,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin")),
):
	"""Upgrade the org to a new plan tier (development mode - no payment required)."""
	if payload.plan not in PLAN_TIERS:
		raise HTTPException(400, f"Invalid plan: {payload.plan}")
	current = get_org_plan(db, org.id)
	current_plan = getattr(current, "plan_tier", "free") or "free"
	plans = list(PLAN_TIERS.keys())
	if plans.index(payload.plan) < plans.index(current_plan):
		raise HTTPException(400, "Cannot downgrade via API - contact support")
	plan = upgrade_org_plan(db, org.id, payload.plan)
	log_audit(db, org_id=org.id, actor_id=current_user.id,
		action="billing.upgrade", category="billing",
		resource_type="org", resource_id=org.id,
		details={"new_plan": payload.plan})
	return {"ok": True, "plan": payload.plan, "name": plan["name"]}


@router.get("/limits")
def get_limits(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst")),
):
	"""Get current plan limits and current utilization."""
	plan = get_org_plan(db, org.id)
	summary = get_usage_summary(db, org.id)
	return {
		"plan": plan["name"],
		"limits": plan,
		"current_usage": summary["usage"],
	}
