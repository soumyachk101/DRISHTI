# Drishti v0.1 -- WiFi scan API
"""REST endpoints for passive WiFi network discovery.
"""
from __future__ import annotations

import logging
from typing import Any

from fastapi import APIRouter, HTTPException

from ..services.wifi_scan import scan as wifi_scan

logger = logging.getLogger("drishti")
router = APIRouter(prefix="/wifi", tags=["wifi"])


@router.get("/networks")
async def list_wifi_networks() -> dict[str, Any]:
    """Return a fresh passive scan of nearby WiFi networks.

    Response: {available, reason?, joined_ssid?, networks: [...]}
    """
    result = wifi_scan()
    if not result.get("available") and not result.get("networks"):
        logger.info("wifi scan unavailable: %s", result.get("reason"))
        return result
    logger.info("wifi scan: %d networks found", len(result.get("networks", [])))
    return result
