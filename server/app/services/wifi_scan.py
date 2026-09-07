# Drishti v0.1 -- WiFi scan service (server-side)
"""Passive WiFi network discovery from the server host.

Mirrors the agent's discover_wifi() but lives server-side so the UI can
request a scan without depending on the watch agent. Read-only: never
joins, authenticates, or captures traffic -- it only listens for beacons.
"""
from __future__ import annotations

import logging
import platform
import re
import subprocess

logger = logging.getLogger("drishti")

_AIRPORT = (
 "/System/Library/PrivateFrameworks/Apple80211.framework/"
 "Versions/Current/Resources/airport"
)


def scan() -> dict:
 """Discover visible WiFi networks.

 Returns {available, reason?, joined_ssid?, networks: [{ssid, bssid,
 channel, signal, security, joined}]}.
 """
 run = lambda cmd: subprocess.run(
 cmd, capture_output=True, text=True, timeout=15
 ).stdout
 networks: list[dict] = []
 joined: str | None = None
 try:
 system = platform.system()
 if system == "Linux":
 text = run([
 "nmcli", "-t", "-f", "ACTIVE,SSID,BSSID,CHAN,SIGNAL,SECURITY",
 "dev", "wifi", "list",
 ])
 for line in text.splitlines():
 parts = re.split(r"(?<!\):", line)
 if len(parts) < 6:
 continue
 active, ssid, bssid, chan, signal, security = parts[:6]
 if not ssid:
 continue
 is_joined = active.lower() == "yes"
 if is_joined:
 joined = ssid
 networks.append({
 "ssid": ssid,
 "bssid": bssid.strip(),
 "channel": chan.strip(),
 "signal": int(signal.strip()) if signal.strip().lstrip("-").isdigit() else 0,
 "security": security.strip(),
 "joined": is_joined,
 })
 elif system == "Darwin":
 text = run([_AIRPORT, "-s"])
 header_idx = 0
 for i, line in enumerate(text.splitlines()):
 if line.strip().startswith("SSID"):
 header_idx = i
 break
 for line in text.splitlines()[header_idx + 1:]:
 cols = line.strip().split()
 if len(cols) < 7:
 continue
 bssid_idx = 0
 for ci, col in enumerate(cols):
 if col.count(":") == 5 and ci > 0:
 bssid_idx = ci
 break
 bssid = cols[bssid_idx]
 ssid = " ".join(cols[:bssid_idx])
 remaining = cols[bssid_idx + 1:]
 rssi_match = re.search(r"(-\d+)", remaining[0] if remaining else "")
 rssi = int(rssi_match.group(1)) if rssi_match else -100
 channel = remaining[1] if len(remaining) > 1 else "0"
 security_list = []
 seen_bssid = False
 for token in remaining[2:]:
 if re.match(r"^[0-9A-Fa-f:]{17}$", token):
 seen_bssid = True
 continue
 if seen_bssid:
 security_list.append(token)
 security = " ".join(security_list).strip() or "Open"
 is_joined = "selected" in security_list or "Associated" in remaining
 if is_joined:
 joined = ssid
 signal_pct = max(0, min(100, 2 * (rssi + 100)))
 networks.append({
 "ssid": ssid,
 "bssid": bssid,
 "channel": channel,
 "signal": signal_pct,
 "security": security,
 "joined": is_joined,
 })
 elif system == "Windows":
 text = run(["netsh", "wlan", "show", "networks", "mode=Bssid"])
 current_ssid = None
 for line in text.splitlines():
 line = line.strip()
 if line.startswith("SSID ") and ":" in line:
 parts = line.split(":", 1)
 if len(parts) == 2:
 current_ssid = parts[1].strip()
 elif line.startswith("BSSID") and current_ssid:
 bssid = line.split(":")[1].strip()
 signal = 0
 security = "Open"
 networks.append({
 "ssid": current_ssid,
 "bssid": bssid,
 "channel": "0",
 "signal": signal,
 "security": security,
 "joined": False,
 })
 elif line.startswith("Authentication") and current_ssid:
 if networks[-1]["ssid"] == current_ssid:
 networks[-1]["security"] = line.split(":")[1].strip()
 elif line.startswith("Signal") and current_ssid:
 if networks[-1]["ssid"] == current_ssid:
 sig_str = line.split(":")[1].strip().rstrip("%")
 networks[-1]["signal"] = int(sig_str) if sig_str.isdigit() else 0
 elif line.startswith("Currently connected"):
 if current_ssid:
 joined = current_ssid
 except FileNotFoundError as exc:
 logger.info("wifi scan tool not found: %s", exc)
 return {"available": False, "reason": f"tool not found: {exc}"}
 except subprocess.TimeoutExpired:
 logger.info("wifi scan timed out")
 return {"available": False, "reason": "scan timed out"}
 except Exception as exc:
 logger.info("wifi scan failed: %s", exc)
 return {"available": False, "reason": str(exc)}

 seen = {}
 for n in networks:
 key = (n["ssid"], n["bssid"])
 if key not in seen:
 seen[key] = n
 unique = list(seen.values())

 if joined:
 for n in unique:
 if n["ssid"] == joined:
 n["joined"] = True
 break

 return {
 "available": True,
 "joined_ssid": joined,
 "networks": unique,
 }
