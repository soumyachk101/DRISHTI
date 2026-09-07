"""
Drishti v0.2 -- WebSocket endpoints.

Real-time push for telemetry, scan progress, and alert notifications.
"""
from __future__ import annotations

import json
import logging
from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session

from app.core.deps import get_current_org
from app.services.live import get_live_telemetry

logger = logging.getLogger("drishti")
router = APIRouter()


class ConnectionManager:
	def __init__(self):
		self.active: dict[str, list[WebSocket]] = {}

	async def connect(self, org_id: str, ws: WebSocket):
		await ws.accept()
		self.active.setdefault(org_id, []).append(ws)

	def disconnect(self, org_id: str, ws: WebSocket):
		if org_id in self.active:
			self.active[org_id].remove(ws)

	async def broadcast(self, org_id: str, message: dict):
		if org_id not in self.active:
			return
		dead = []
		for ws in self.active[org_id]:
			try:
				await ws.send_json(message)
			except Exception:
				dead.append(ws)
		for ws in dead:
			self.disconnect(org_id, ws)


manager = ConnectionManager()


@router.websocket("/ws/live/{org_id}")
async def live_ws(websocket: WebSocket, org_id: str):
	"""Real-time telemetry via WebSocket."""
	await manager.connect(org_id, websocket)
	try:
		while True:
			data = await websocket.receive_text()
			msg = json.loads(data)
			if msg.get("type") == "ping":
				await websocket.send_json({"type": "pong", "ts": datetime.now(timezone.utc).isoformat()})
			elif msg.get("type") == "subscribe":
				await websocket.send_json({"type": "subscribed", "org_id": org_id})
	except WebSocketDisconnect:
		manager.disconnect(org_id, websocket)
	except Exception as e:
		logger.error(f"WebSocket error: {e}")
		manager.disconnect(org_id, websocket)


async def broadcast_telemetry(db: Session, org_id: str):
	"""Broadcast telemetry to connected clients."""
	data = get_live_telemetry(db, org_id)
	await manager.broadcast(org_id, {"type": "telemetry", "data": data, "ts": datetime.now(timezone.utc).isoformat()})
