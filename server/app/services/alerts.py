"""
Drishti v0.2 -- Real-time alerts service with WebSocket broadcasting.
"""
from __future__ import annotations

import logging
from datetime import datetime, timezone
from typing import Any

from sqlalchemy import select, desc
from sqlalchemy.orm import Session

from app.models import Alert, Organization

logger = logging.getLogger("drishti")


def create_alert(db: Session, org_id: str, *, alert_type: str, severity: str,
	title: str, description: str, source: str = None,
	resource_id: str = None, metadata: dict = None) -> Alert:
	"""Create a new alert."""
	alert = Alert(
		org_id=org_id,
		alert_type=alert_type,
		severity=severity,
		title=title,
		description=description,
		source=source,
		resource_id=resource_id,
		alert_metadata=metadata,
		is_read=0,
		created_at=datetime.now(timezone.utc),
	)
	db.add(alert)
	db.flush()
	return alert


def get_alerts(db: Session, org_id: str, *, unread_only: bool = False,
	severity: str = None, alert_type: str = None, limit: int = 50) -> list[Alert]:
	"""Get alerts for an org with optional filters."""
	from app.models import Alert
	q = select(Alert).where(Alert.org_id == org_id)
	if unread_only:
		q = q.where(Alert.is_read == 0)
	if severity:
		q = q.where(Alert.severity == severity)
	if alert_type:
		q = q.where(Alert.alert_type == alert_type)
	q = q.order_by(desc(Alert.created_at)).limit(limit)
	return list(db.scalars(q).all())


def mark_alert_read(db: Session, alert_id: str, org_id: str) -> Alert | None:
	"""Mark an alert as read."""
	alert = db.scalar(select(Alert).where(Alert.id == alert_id, Alert.org_id == org_id))
	if alert:
		alert.is_read = 1
		alert.read_at = datetime.now(timezone.utc)
		db.flush()
	return alert


def mark_all_alerts_read(db: Session, org_id: str) -> int:
	"""Mark all alerts as read for an org."""
	alerts = db.scalars(select(Alert).where(Alert.org_id == org_id, Alert.is_read == 0)).all()
	count = 0
	for alert in alerts:
		alert.is_read = 1
		alert.read_at = datetime.now(timezone.utc)
		count += 1
	db.flush()
	return count


def delete_alert(db: Session, alert_id: str, org_id: str) -> bool:
	"""Delete an alert."""
	alert = db.scalar(select(Alert).where(Alert.id == alert_id, Alert.org_id == org_id))
	if alert:
		db.delete(alert)
		db.flush()
		return True
	return False


def get_unread_count(db: Session, org_id: str) -> int:
	"""Get count of unread alerts."""
	count = db.scalar(
		select(Alert.id).where(Alert.org_id == org_id, Alert.is_read == 0).count()
	)
	return count or 0
