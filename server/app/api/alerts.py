"""
Drishti v0.2 -- Alert API.
"""
from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.deps import get_current_org, get_current_user, require_role
from app.db import get_db
from app.services.alerts import (
	get_alerts, mark_alert_read, mark_all_alerts_read,
	delete_alert, get_unread_count, create_alert,
)
from app.services.audit import log_audit

router = APIRouter(prefix="/api/alerts", tags=["alerts"])


class AlertOut(BaseModel):
	id: str
	alert_type: str
	severity: str
	title: str
	description: str
	source: str | None
	resource_id: str | None
	is_read: bool
	created_at: str


class CreateAlert(BaseModel):
	alert_type: str
	severity: str
	title: str
	description: str
	source: str | None = None
	resource_id: str | None = None


@router.get("", response_model=list[AlertOut])
def list_alerts(
	unread_only: bool = False,
	severity: str = None,
	alert_type: str = None,
	limit: int = 50,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst", "viewer")),
):
	"""List alerts for the current org."""
	alerts = get_alerts(db, org.id, unread_only=unread_only,
		severity=severity, alert_type=alert_type, limit=limit)
	return [
		AlertOut(
			id=str(a.id),
			alert_type=a.alert_type,
			severity=a.severity,
			title=a.title,
			description=a.description,
			source=a.source,
			resource_id=a.resource_id,
			is_read=bool(a.is_read),
			created_at=a.created_at.isoformat() if a.created_at else "",
		)
		for a in alerts
	]


@router.get("/unread-count")
def unread_count(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst", "viewer")),
):
	"""Get count of unread alerts."""
	count = get_unread_count(db, org.id)
	return {"count": count}


@router.post("/{alert_id}/read")
def read_alert(
	alert_id: str,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst", "viewer")),
):
	"""Mark an alert as read."""
	alert = mark_alert_read(db, alert_id, org.id)
	if not alert:
		raise HTTPException(404, "Alert not found")
	return {"ok": True}


@router.post("/read-all")
def read_all(
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst", "viewer")),
):
	"""Mark all alerts as read."""
	count = mark_all_alerts_read(db, org.id)
	return {"ok": True, "count": count}


@router.delete("/{alert_id}")
def delete_alert_endpoint(
	alert_id: str,
	db: Session = Depends(get_db),
	org=Depends(get_current_org),
	current_user=Depends(require_role("admin", "analyst")),
):
	"""Delete an alert."""
	if delete_alert(db, alert_id, org.id):
		return {"ok": True}
	raise HTTPException(404, "Alert not found")
