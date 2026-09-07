# 👁️ Drishti

> **See the invisible. Price the risk. Fix it first.**

Drishti is a defensive cybersecurity platform that maps your network, prices every attack path in real dollars, and generates Ansible playbooks to close the gaps — before adversaries find them. Built on a graph-theoretic attack-surface engine, Drishti turns infrastructure chaos into actionable, prioritized remediation.

---

<div align="center">

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![NetworkX](https://img.shields.io/badge/NetworkX-3.4-2C5AA0)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)

**Defensive only. Maps, prices, and remediates. Never attacks.**

</div>

---

## 📑 Table of Contents

- [What Drishti Does](#-what-drishti-does)
- [Architecture Overview](#-architecture-overview)
- [System Architecture (C4)](#-system-architecture-c4)
- [Data Flow](#-data-flow)
- [Backend Deep Dive](#-backend-deep-dive)
- [Attack Graph Engine](#-attack-graph-engine)
- [Risk Scoring Model](#-risk-scoring-model)
- [Recompute & Exposure Tracking](#-recompute--exposure-tracking)
- [Authentication & Security](#-authentication--security)
- [Features](#-features)
- [Quick Start](#-quick-start)
- [Tech Stack](#-tech-stack)
- [Repository Map](#-repository-map)
- [Testing](#-testing)
- [Demo Network — Acme Retail](#-demo-network--acme-retail)
- [Documentation](#-documentation)
- [Contributing](#-contributing)

---

## 🎯 What Drishti Does

| Capability | What It Means |
|---|---|
| **Network Discovery** | Agents auto-discover devices via DNS, connection tables, and mDNS — zero manual entry |
| **Attack Graph** | NetworkX builds a directed graph of every asset; Yen's algorithm finds all Internet→crown-jewel paths |
| **Risk Pricing** | CVSS × criticality × blast radius → dollar exposure per asset and per attack path |
| **Breach Simulation** | Step through how an attacker would traverse your network, hop by hop |
| **Live Watch** | Real-time device telemetry with a force-directed topology map |
| **AI Remediation** | LLM-assisted remediation plans + Ansible playbook generation |
| **URL Trust** | Heuristic + ML scoring for URL reputation with WHOIS lookup |
| **Deep Scan** | Autonomous nmap scanning triggered on schedule or on demand |
| **Telegram Alerts** | Real-time push notifications for critical findings |
| **Chrome Guard** | MV3 extension that blocks malicious URLs at the browser |

---

## 🏗️ Architecture Overview

Drishti is a multi-tier, defensive security platform with four runtime planes:

```
┌─────────────────────────────────────────────────────────┐
│ 👤 Security Analyst │
│ ┌───────────────────────────────────────────────────┐ │
│ │ 🌐 Web UI (React + Vite + ReactFlow) │ │
│ │ Port 5173 · 12 feature modules │ │
│ └────────────────────┬──────────────────────────────┘ │
└───────────────────────┼─────────────────────────────────┘
 │ HTTPS (JWT Bearer)
 ▼
┌─────────────────────────────────────────────────────────┐
│ 🖥️ Backend API (FastAPI + SQLAlchemy) │
│ Port 8000 · 16 REST routers · 10 ORM models │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │ Risk │ │ Attack │ │ Deep │ │ URL │ │
│ │ Engine │ │ Paths │ │ Scan │ │ Trust │ │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘ │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │ Live │ │ Intel │ │ Hardening│ │ Telegram │ │
│ │ Watch │ │ Feeds │ │ (Ansible)│ │ Alerts │ │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘ │
└────────┬──────────────┬──────────────┬─────────────────┘
 │ │ │
 ┌────▼────┐ ┌────▼────┐ ┌────▼────┐
 │ SQLite │ │ Redis │ │ NVD │
 │ (Dev) │ │(Cache) │ │ API │
 └─────────┘ └─────────┘ └─────────┘
 ▲
 │ ingest / polling
 ┌────┴──────────────────────────────┐
 │ 👁️ Edge Agent (Python stdlib) │
 │ Device discovery · mDNS · DNS │
 │ Connection tables · Live watch │
 └───────────────────────────────────┘
 ▲
 │
 ┌────┴──────────────────────────────┐
 │ 🧩 Chrome Extension (MV3) │
 │ URL blocking · Warning page │
 └───────────────────────────────────┘
```

---

## 🏛️ System Architecture (C4)

### C1 — System Context

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 840" role="img" aria-label="C1 System Context: analyst and external services interact with the Drishti platform via Web UI, REST API, Edge Agent, and Chrome Extension">
 <title>C1 — System Context</title>
 <desc>Security analyst uses Web UI; Edge Agent and Chrome Extension ingest data; API connects to NVD, Telegram, DNS, and nmap</desc>

 <!-- EXTERNAL subgraph boundary -->
 <rect x="40" y="40" width="1020" height="280" rx="10" ry="10"
 fill="#0f3460" stroke="#38c6f4" stroke-width="1.5" opacity="0.3"/>
 <text x="60" y="68" fill="#e0e0e0" font-size="12" font-family="system-ui, sans-serif" font-weight="600">EXTERNAL</text>

 <!-- DRISHTI subgraph boundary -->
 <rect x="40" y="420" width="1020" height="340" rx="10" ry="10"
 fill="#0f3460" stroke="#e94560" stroke-width="2" opacity="0.3"/>
 <text x="60" y="448" fill="#e94560" font-size="12" font-family="system-ui, sans-serif" font-weight="700">DRISHTI Platform</text>

 <!-- Analyst node -->
 <rect x="60" y="88" width="200" height="80" rx="6" fill="#1a1a2e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="160" y="110" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">👤 Security Analyst</text>
 <text x="160" y="128" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Pricing, triage, remediation</text>

 <!-- External services -->
 <rect x="380" y="88" width="160" height="60" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="460" y="110" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🌐 NVD API</text>
 <text x="460" y="128" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">CVE database</text>

 <rect x="580" y="88" width="160" height="60" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="660" y="110" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">💬 Telegram</text>
 <text x="660" y="128" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Push alerts</text>

 <rect x="780" y="88" width="160" height="60" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="860" y="110" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔍 DNS / mDNS</text>
 <text x="860" y="128" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Device discovery</text>

 <rect x="380" y="200" width="160" height="60" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="460" y="222" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔎 nmap</text>
 <text x="460" y="240" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Deep scanner</text>

 <!-- Drishti platform nodes -->
 <rect x="80" y="480" width="220" height="80" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="2"/>
 <text x="190" y="502" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🌐 Web UI</text>
 <text x="190" y="520" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">React + TypeScript</text>

 <rect x="440" y="480" width="220" height="80" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="2"/>
 <text x="550" y="502" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🖥️ Backend API</text>
 <text x="550" y="520" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">FastAPI</text>

 <rect x="80" y="620" width="220" height="80" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="190" y="642" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">👁️ Edge Agent</text>
 <text x="190" y="660" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Python stdlib</text>

 <rect x="440" y="620" width="220" height="80" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="550" y="642" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🧩 Chrome Extension</text>
 <text x="550" y="660" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Manifest V3</text>

 <!-- Vertical divider between subgraphs -->
 <line x1="40" y1="340" x2="1060" y2="340" stroke="#38c6f4" stroke-width="0.5" stroke-dasharray="4,4" opacity="0.4"/>

 <!-- ARROWS with labels -->

 <!-- Analyst → Web UI -->
 <line x1="160" y1="168" x2="160" y2="478" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="165" y="310" width="100" height="20" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="215" y="324" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">HTTPS + JWT</text>

 <!-- Web UI → API -->
 <line x1="300" y1="520" x2="438" y2="520" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="344" y="503" width="90" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="389" y="516" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">REST / JSON</text>

 <!-- Agent → API -->
 <line x1="300" y1="660" x2="438" y2="600" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="300" y="612" width="100" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="350" y="625" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">POST /ingest</text>

 <!-- Extension → API -->
 <line x1="660" y1="660" x2="660" y2="562" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="665" y="592" width="110" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="720" y="605" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">POST /urltrust</text>

 <!-- API → NVD -->
 <line x1="550" y1="480" x2="460" y2="148" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#arrowhead)" stroke-dasharray="6,3"/>
 <rect x="490" y="334" width="80" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="530" y="347" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">CVE lookup</text>

 <!-- API → Telegram -->
 <line x1="660" y1="520" x2="660" y2="148" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#arrowhead)" stroke-dasharray="6,3"/>
 <rect x="665" y="334" width="100" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="715" y="347" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Push notifications</text>

 <!-- Agent → DNS -->
 <line x1="190" y1="620" x2="280" y2="148" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)" stroke-dasharray="6,3"/>
 <rect x="198" y="374" width="110" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="253" y="387" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">mDNS / DNS queries</text>

 <!-- API → nmap -->
 <line x1="550" y1="620" x2="460" y2="260" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)" stroke-dasharray="6,3"/>
 <rect x="494" y="420" width="80" height="18" rx="3" fill="#0a0a1a" opacity="0.85"/>
 <text x="534" y="433" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">subprocess</text>

 <!-- Arrow marker definition -->
 <defs>
 <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" opacity="0.7"/>
 </marker>
 </defs>

 <!-- Set currentColor for all strokes -->
 <g color="#666" style="stroke:currentColor">
 <!-- most strokes set individually above; this provides fallback -->
 </g>
 </svg>
 <figcaption><strong>Figure 1.</strong> C1 System Context — the Security Analyst and external services (NVD, Telegram, DNS, nmap) interact with the Drishti platform through the Web UI, Backend API, Edge Agent, and Chrome Extension.</figcaption>
</figure>

### C2 — Container Diagram

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" role="img" aria-label="C2 Container Diagram: client, server, agent, data, and external service tiers with REST and WebSocket connections">
 <title>C2 — Container Diagram</title>
 <desc>Four-tier architecture: client tier (Web SPA, Chrome Extension) talks to server tier (FastAPI routers, services, models, auth) which reads from data tier (PostgreSQL, Redis) and calls external services (NVD, Telegram, LLM); edge tier agents ingest via REST</desc>

 <!-- Horizontal band dividers (light) -->
 <line x1="0" y1="0" x2="1200" y2="0" stroke="#38c6f4" stroke-width="1"/>

 <!-- CLIENT subgraph -->
 <rect x="20" y="20" width="260" height="200" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="40" y="44" fill="#e94560" font-size="11" font-family="system-ui, sans-serif" font-weight="700">CLIENT — Client Tier</text>
 <line x1="20" y1="50" x2="280" y2="50" stroke="#e94560" stroke-width="0.6" opacity="0.5"/>

 <rect x="40" y="60" width="220" height="68" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="150" y="80" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🌐 Web SPA</text>
 <text x="150" y="98" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">React 18 · Vite 5</text>
 <text x="150" y="113" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">ReactFlow · Recharts</text>

 <rect x="40" y="140" width="220" height="68" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="150" y="160" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🧩 Chrome Extension</text>
 <text x="150" y="178" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">MV3 · Service Worker</text>
 <text x="150" y="193" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Block page + caching</text>

 <!-- SERVER subgraph -->
 <rect x="320" y="20" width="520" height="360" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="340" y="44" fill="#e94560" font-size="11" font-family="system-ui, sans-serif" font-weight="700">SERVER — FastAPI 0.115</text>
 <line x1="320" y1="50" x2="840" y2="50" stroke="#e94560" stroke-width="0.6" opacity="0.5"/>

 <rect x="340" y="58" width="480" height="50" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="580" y="76" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">📡 16 REST Routers</text>
 <text x="580" y="94" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">api/v1/*.py + api/*.py</text>

 <rect x="340" y="116" width="480" height="50" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="580" y="134" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">⚙️ 14 Service Modules</text>
 <text x="580" y="152" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">services/*.py</text>

 <rect x="340" y="174" width="230" height="50" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="455" y="192" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🗄️ 10 ORM Models</text>
 <text x="455" y="210" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">SQLAlchemy 2.0 + Alembic</text>

 <rect x="590" y="174" width="230" height="50" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="705" y="192" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔐 Auth Layer</text>
 <text x="705" y="210" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">JWT 15m/7d + bcrypt</text>

 <rect x="340" y="232" width="480" height="40" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="580" y="257" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🛡️ Core — Rate-limit · Errors · Deps</text>

 <!-- AGENT subgraph -->
 <rect x="320" y="420" width="260" height="140" rx="8" fill="#16213e" stroke="#38c6f4" stroke-width="1.5" opacity="0.35"/>
 <text x="340" y="444" fill="#38c6f4" font-size="11" font-family="system-ui, sans-serif" font-weight="700">AGENT — Edge Tier</text>
 <line x1="320" y1="450" x2="580" y2="450" stroke="#38c6f4" stroke-width="0.6" opacity="0.5"/>

 <rect x="340" y="460" width="220" height="80" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="450" y="480" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">drishti_watch.py</text>
 <text x="450" y="498" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Live daemon · DNS/conn/devices</text>

 <rect x="340" y="512" width="220" height="40" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="450" y="537" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">drishti_agent.py</text>

 <!-- DATA subgraph -->
 <rect x="620" y="420" width="360" height="140" rx="8" fill="#16213e" stroke="#f4d03f" stroke-width="1.5" opacity="0.25"/>
 <text x="640" y="444" fill="#f4d03f" font-size="11" font-family="system-ui, sans-serif" font-weight="700">DATA — Data Tier</text>
 <line x1="620" y1="450" x2="980" y2="450" stroke="#f4d03f" stroke-width="0.6" opacity="0.5"/>

 <rect x="640" y="460" width="160" height="80" rx="6" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="720" y="480" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🗄️ SQLite / PostgreSQL</text>
 <text x="720" y="498" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">21 tables · Alembic</text>

 <rect x="820" y="460" width="140" height="80" rx="6" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="890" y="480" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">⚡ Redis</text>
 <text x="890" y="498" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Session · Rate-limit</text>

 <!-- EXTERNAL subgraph -->
 <rect x="920" y="20" width="260" height="200" rx="8" fill="#16213e" stroke="#38c6f4" stroke-width="1.5" opacity="0.35"/>
 <text x="940" y="44" fill="#38c6f4" font-size="11" font-family="system-ui, sans-serif" font-weight="700">EXTERNAL — External Services</text>
 <line x1="920" y1="50" x2="1180" y2="50" stroke="#38c6f4" stroke-width="0.6" opacity="0.5"/>

 <rect x="940" y="58" width="220" height="54" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="1050" y="78" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">NVD API</text>
 <text x="1050" y="96" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">CVE enrichment</text>

 <rect x="940" y="120" width="220" height="54" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="1050" y="140" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">Telegram Bot API</text>
 <text x="1050" y="158" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Alert push</text>

 <rect x="940" y="182" width="220" height="32" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="1050" y="202" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">LLM Provider — AI remediation + chat</text>

 <!-- Solid arrows (request path) -->

 <!-- Web → Routers -->
 <line x1="260" y1="94" x2="318" y2="94" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="264" y="75" width="96" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="312" y="87" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">HTTPS + JWT</text>

 <!-- Ext → Routers -->
 <line x1="260" y1="174" x2="318" y2="174" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="264" y="155" width="100" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="314" y="167" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">HTTPS + Bearer</text>

 <!-- Agent → Routers -->
 <line x1="300" y1="500" x2="318" y2="272" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="303" y="360" width="80" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="343" y="372" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">ingest</text>

 <!-- Routers → Auth -->
 <line x1="580" y1="108" x2="580" y2="148" stroke="#aaa" stroke-width="1" marker-end="url(#arrow-grey)"/>

 <!-- Routers → Services -->
 <line x1="580" y1="166" x2="580" y2="200" stroke="#aaa" stroke-width="1" marker-end="url(#arrow-grey)"/>

 <!-- Services → Models -->
 <line x1="580" y1="252" x2="580" y2="272" stroke="#aaa" stroke-width="1" marker-end="url(#arrow-grey)"/>

 <!-- Models → DB -->
 <line x1="455" y1="224" x2="455" y2="458" stroke="#f4d03f" stroke-width="1" marker-end="url(#arrowhead)"/>
 <rect x="420" y="310" width="90" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="465" y="322" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">SQLAlchemy ORM</text>

 <!-- Services → Redis -->
 <line x1="705" y1="224" x2="890" y2="458" stroke="#f4d03f" stroke-width="1" marker-end="url(#arrow-grey)" stroke-dasharray="4,3"/>
 <rect x="740" y="316" width="100" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="790" y="328" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Session cache</text>

 <!-- Dashed arrows (external calls from services) -->
 <line x1="340" y1="166" x2="940" y2="80" stroke="#f4d03f" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash)"/>
 <rect x="640" y="108" width="90" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="685" y="120" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">CVE lookup</text>

 <line x1="340" y1="130" x2="940" y2="140" stroke="#f4d03f" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash)"/>
 <rect x="640" y="124" width="70" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="675" y="136" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">notify</text>

 <line x1="340" y1="186" x2="940" y2="198" stroke="#f4d03f" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash)"/>
 <rect x="640" y="176" width="70" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="675" y="188" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">AI calls</text>

 <!-- Marker definitions -->
 <defs>
 <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" opacity="0.8"/>
 </marker>
 <marker id="arrow-grey" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
 <polygon points="0 0, 8 3, 0 6" fill="#888" opacity="0.7"/>
 </marker>
 <marker id="arrow-dash" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
 <polygon points="0 0, 8 3, 0 6" fill="#f4d03f" opacity="0.7"/>
 </marker>
 </defs>
 </svg>
 <figcaption><strong>Figure 2.</strong> C2 Container Diagram — four-tier architecture: client (Web SPA + Chrome Extension) connects over HTTPS to FastAPI routers, which delegate through the service and model layers to PostgreSQL/Redis and call out to NVD, Telegram, and the LLM provider.</figcaption>
</figure>

### C3 — Backend Service Layer

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="C3 Backend Service Layer: 16 API routers feed 14 service modules which read/write through 10 ORM models">
 <title>C3 — Backend Service Layer</title>
 <desc>Three-layer architecture: API routers at the top (16 endpoints), service modules in the middle (14 services including risk engine, attack paths, AI, deepscan), and ORM models at the bottom (10 data models)</desc>

 <!-- API_LAYER subgraph -->
 <rect x="20" y="20" width="1160" height="220" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="40" y="44" fill="#e94560" font-size="11" font-family="system-ui, sans-serif" font-weight="700">📡 API Routers (16 endpoints)</text>
 <line x1="20" y1="50" x2="1180" y2="50" stroke="#e94560" stroke-width="0.6" opacity="0.5"/>

 <!-- 16 API router nodes in 4 rows -->
 <rect x="40" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="100" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">health</text>

 <rect x="172" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="232" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">auth</text>

 <rect x="304" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="364" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">org</text>

 <rect x="436" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="496" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">ingest</text>

 <rect x="568" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="628" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">assets</text>

 <rect x="700" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="760" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">findings</text>

 <rect x="832" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="892" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">graph</text>

 <rect x="964" y="60" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="1024" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">paths</text>

 <rect x="1096" y="60" width="100" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="1146" y="81" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">ai, dash…</text>

 <!-- second row of routers -->
 <rect x="40" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="100" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">dashboard</text>

 <rect x="172" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="232" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">report</text>

 <rect x="304" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="364" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">live</text>

 <rect x="436" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="496" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">netconfig</text>

 <rect x="568" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="628" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">urltrust</text>

 <rect x="700" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="760" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">scan</text>

 <rect x="832" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="892" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">admin</text>

 <rect x="964" y="104" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2" opacity="0.5"/>
 <text x="1024" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">…</text>

 <rect x="1096" y="104" width="100" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2" opacity="0.5"/>
 <text x="1146" y="125" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">…</text>

 <!-- SERVICE_LAYER subgraph -->
 <rect x="20" y="280" width="1160" height="400" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="40" y="304" fill="#e94560" font-size="11" font-family="system-ui, sans-serif" font-weight="700">⚙️ Service Layer</text>
 <line x1="20" y1="310" x2="1180" y2="310" stroke="#e94560" stroke-width="0.6" opacity="0.5"/>

 <!-- 14 service nodes in two columns -->
 <rect x="40" y="320" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="180" y="335" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">risk_engine.py</text>
 <text x="180" y="349" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">NetworkX DiGraph · Node pricing</text>

 <rect x="340" y="320" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="480" y="335" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">attack_paths.py</text>
 <text x="480" y="349" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Yen's k-shortest · Path enumeration</text>

 <rect x="640" y="320" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="780" y="335" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">impact.py</text>
 <text x="780" y="349" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Dollar scoring · CVSS × blast radius</text>

 <rect x="940" y="320" width="240" height="36" rx="4" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="1060" y="335" fill="#1a1a2e" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle" font-weight="600">ai/</text>
 <text x="1060" y="349" fill="#1a1a2e" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">LLM chat + remediation</text>

 <rect x="40" y="368" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="180" y="383" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">recompute.py</text>
 <text x="180" y="397" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Exposure delta · Live recompute</text>

 <rect x="340" y="368" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="480" y="383" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">ingest.py</text>
 <text x="480" y="397" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Agent payload processing</text>

 <rect x="640" y="368" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="780" y="383" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">urltrust/</text>
 <text x="780" y="397" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Heuristic + ML scoring</text>

 <rect x="940" y="368" width="240" height="36" rx="4" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="1060" y="383" fill="#1a1a2e" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle" font-weight="600">deepscan/</text>
 <text x="1060" y="397" fill="#1a1a2e" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">nmap scanner · CVE integration</text>

 <rect x="40" y="416" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="180" y="431" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">netconfig/</text>
 <text x="180" y="445" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Cisco config generation</text>

 <rect x="340" y="416" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="480" y="431" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">live.py</text>
 <text x="480" y="445" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Watch orchestration</text>

 <rect x="640" y="416" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="780" y="431" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">intel.py</text>
 <text x="780" y="445" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Threat feed integration</text>

 <rect x="940" y="416" width="240" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="1060" y="431" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">telegram_alerts.py</text>
 <text x="1060" y="445" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Push notifications</text>

 <rect x="40" y="464" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="180" y="479" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">autoscan.py</text>
 <text x="180" y="493" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Scheduled scans</text>

 <rect x="340" y="464" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="480" y="479" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">hardening.py</text>
 <text x="480" y="493" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Ansible playbooks</text>

 <rect x="640" y="464" width="280" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="780" y="479" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">accounts.py</text>
 <text x="780" y="493" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">User management</text>

 <rect x="940" y="464" width="240" height="36" rx="4" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="1060" y="479" fill="#fff" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">dashboard_service.py</text>
 <text x="1060" y="493" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Metrics aggregation</text>

 <!-- DATA_LAYER subgraph -->
 <rect x="20" y="720" width="1160" height="160" rx="8" fill="#16213e" stroke="#38c6f4" stroke-width="1.5" opacity="0.25"/>
 <text x="40" y="744" fill="#38c6f4" font-size="11" font-family="system-ui, sans-serif" font-weight="700">🗄️ Data Layer</text>
 <line x1="20" y1="750" x2="1180" y2="750" stroke="#38c6f4" stroke-width="0.6" opacity="0.5"/>

 <rect x="40" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="100" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">org.py</text>

 <rect x="172" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="232" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">asset.py</text>

 <rect x="304" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="364" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">vuln.py</text>

 <rect x="436" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="496" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">finding.py</text>

 <rect x="568" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="628" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">path.py</text>

 <rect x="700" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="760" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">scan.py</text>

 <rect x="832" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="892" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">remediation.py</text>

 <rect x="964" y="760" width="120" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="1024" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">live.py</text>

 <rect x="1096" y="760" width="100" height="32" rx="4" fill="#16213e" stroke="#38c6f4" stroke-width="1.2" opacity="0.5"/>
 <text x="1146" y="781" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">…</text>

 <!-- Layer-to-layer flow arrows -->
 <line x1="600" y1="240" x2="600" y2="318" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="608" y="274" width="80" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="648" y="286" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">dispatch</text>

 <line x1="600" y1="680" x2="600" y2="718" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="608" y="692" width="80" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="648" y="704" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">CRUD</text>

 <!-- Within-service dashed connectors -->
 <line x1="420" y1="338" x2="420" y2="338" stroke="#f4d03f" stroke-width="1" stroke-dasharray="3,3" opacity="0"/>

 <defs>
 <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="#38c6f4" opacity="0.8"/>
 </marker>
 </defs>
 </svg>
 <figcaption><strong>Figure 3.</strong> C3 Backend Service Layer — 16 API routers at the top dispatch to 14 service modules (risk engine, attack paths, impact scoring, AI, deepscan, etc.), which read and write through 10 SQLAlchemy ORM models.</figcaption>
</figure>

---

## 🔄 Data Flow

### End-to-End: From Discovery to Remediation

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" role="img" aria-label="End-to-end data flow: from discovery and ingestion through graph analysis and event-driven recompute to output dashboards, maps, and alerts">
 <title>End-to-End Data Flow</title>
 <desc>Five phases: discovery (agent, nmap, extension) feed ingestion (POST, validate, persist), which feeds analysis (graph build, Yen's k-shortest, price paths, aggregate), with event triggers causing recompute, and seven outputs rendered to the user</desc>

 <!-- Background grid (subtle) -->
 <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
 <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1a1a2e" stroke-width="0.5"/>
 </pattern>
 <rect width="1200" height="760" fill="url(#grid)" opacity="0.4"/>

 <!-- Phase 1 - DISCOVERY (horizontal) -->
 <rect x="20" y="20" width="1160" height="130" rx="8" fill="#16213e" stroke="#38c6f4" stroke-width="1.5" opacity="0.4"/>
 <text x="40" y="46" fill="#38c6f4" font-size="11" font-family="system-ui, sans-serif" font-weight="700">Phase 1 — DISCOVERY</text>
 <line x1="20" y1="52" x2="1180" y2="52" stroke="#38c6f4" stroke-width="0.6" opacity="0.5"/>

 <rect x="40" y="62" width="340" height="76" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="210" y="84" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">👁️ Agent</text>
 <text x="210" y="101" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">dns / conn / devices scan</text>
 <text x="210" y="116" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ HTTPS POST</text>

 <rect x="410" y="62" width="340" height="76" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="580" y="84" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔎 Deep Scan</text>
 <text x="580" y="101" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">nmap + NVD CVE</text>
 <text x="580" y="116" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ scheduled</text>

 <rect x="780" y="62" width="360" height="76" rx="6" fill="#16213e" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="960" y="84" fill="#e0e0e0" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🧩 Extension</text>
 <text x="960" y="101" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">URL telemetry</text>
 <text x="960" y="116" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ HTTPS POST</text>

 <!-- Arrow: D1→I1 -->
 <line x1="380" y1="100" x2="408" y2="100" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="388" y="84" width="28" height="14" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="402" y="95" fill="#38c6f4" font-size="9" font-family="system-ui, sans-serif" text-anchor="middle">HTTPS</text>

 <!-- Arrow: D2→I2 -->
 <line x1="750" y1="100" x2="778" y2="100" stroke="#38c6f4" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrowhead)"/>
 <rect x="754" y="84" width="48" height="14" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="778" y="95" fill="#38c6f4" font-size="9" font-family="system-ui, sans-serif" text-anchor="middle">scheduled</text>

 <!-- Arrow: D3→I1 -->
 <line x1="1140" y1="100" x2="1140" y2="272" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>

 <!-- Phase 2 - INGEST (horizontal) -->
 <rect x="20" y="160" width="1160" height="130" rx="8" fill="#16213e" stroke="#38c6f4" stroke-width="1.5" opacity="0.4"/>
 <text x="40" y="186" fill="#38c6f4" font-size="11" font-family="system-ui, sans-serif" font-weight="700">Phase 2 — INGESTION</text>
 <line x1="20" y1="192" x2="1180" y2="192" stroke="#38c6f4" stroke-width="0.6" opacity="0.5"/>

 <rect x="40" y="200" width="340" height="76" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="210" y="222" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">📥 POST /api/v1/ingest</text>
 <text x="210" y="240" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">JSON payload</text>

 <rect x="410" y="200" width="340" height="76" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="580" y="222" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔍 Validate + Transform</text>
 <text x="580" y="240" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Pydantic schemas</text>

 <rect x="780" y="200" width="360" height="76" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="960" y="222" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">💾 Persist</text>
 <text x="960" y="240" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">SQLAlchemy ORM</text>

 <!-- Arrow: I1→I2→I3 -->
 <line x1="380" y1="238" x2="408" y2="238" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <text x="392" y="232" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" text-anchor="middle">→</text>

 <line x1="750" y1="238" x2="778" y2="238" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <text x="762" y="232" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" text-anchor="middle">→</text>

 <!-- Phase 3 - ANALYSIS (vertical stack) -->
 <rect x="20" y="310" width="1160" height="180" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.4"/>
 <text x="40" y="336" fill="#e94560" font-size="11" font-family="system-ui, sans-serif" font-weight="700">Phase 3 — GRAPH ANALYSIS</text>
 <line x1="20" y1="342" x2="1180" y2="342" stroke="#e94560" stroke-width="0.6" opacity="0.5"/>

 <rect x="40" y="350" width="1120" height="56" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="600" y="372" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🕸️ Build NetworkX DiGraph</text>
 <text x="600" y="390" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Nodes = assets · Edges = reachability</text>

 <rect x="40" y="408" width="1120" height="56" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="600" y="430" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔍 Yen's k-Shortest</text>
 <text x="600" y="448" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">All Internet → jewel paths</text>

 <rect x="40" y="466" width="1120" height="56" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="600" y="488" fill="#fff" font-size="11" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">💰 Price Every Path</text>
 <text x="600" y="506" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">CVSS × blast radius × $</text>

 <!-- Arrow I3→A1 -->
 <line x1="960" y1="276" x2="960" y2="348" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="968" y="304" width="70" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="1003" y="316" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">→ graph</text>

 <!-- Vertical arrows between analysis steps -->
 <line x1="600" y1="406" x2="600" y2="406" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <line x1="600" y1="464" x2="600" y2="464" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>

 <!-- Phase 4 - TRIGGER (vertical stack) -->
 <rect x="20" y="510" width="1160" height="140" rx="8" fill="#16213e" stroke="#f4d03f" stroke-width="1.5" opacity="0.4"/>
 <text x="40" y="536" fill="#f4d03f" font-size="11" font-family="system-ui, sans-serif" font-weight="700">Phase 4 — EVENT-DRIVEN RECOMPUTE</text>
 <line x1="20" y1="542" x2="1180" y2="542" stroke="#f4d03f" stroke-width="0.6" opacity="0.5"/>

 <!-- 5 triggers in a row -->
 <rect x="40" y="550" width="210" height="44" rx="5" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="145" y="568" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">✅ Finding resolved</text>
 <text x="145" y="584" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ trigger recompute</text>

 <rect x="270" y="550" width="210" height="44" rx="5" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="375" y="568" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🆕 New finding</text>
 <text x="375" y="584" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ trigger recompute</text>

 <rect x="500" y="550" width="210" height="44" rx="5" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="605" y="568" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">💎 Asset added/removed</text>
 <text x="605" y="584" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ trigger recompute</text>

 <rect x="730" y="550" width="210" height="44" rx="5" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="835" y="568" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔧 Vuln patched</text>
 <text x="835" y="584" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ trigger recompute</text>

 <rect x="960" y="550" width="200" height="44" rx="5" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="1060" y="568" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🗑️ Asset removed</text>
 <text x="1060" y="584" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">→ trigger recompute</text>

 <!-- Arrow: Triggers → A1 (dashed) -->
 <line x1="960" y1="522" x2="600" y2="406" stroke="#f4d03f" stroke-width="1.2" stroke-dasharray="6,3" marker-end="url(#arrow-dash)"/>
 <rect x="780" y="456" width="100" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="830" y="468" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">recompute graph</text>

 <!-- Phase 5 - OUTPUT (horizontal) -->
 <rect x="20" y="670" width="1160" height="130" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.4"/>
 <text x="40" y="696" fill="#e94560" font-size="11" font-family="system-ui, sans-serif" font-weight="700">Phase 5 — OUTPUT</text>
 <line x1="20" y1="702" x2="1180" y2="702" stroke="#e94560" stroke-width="0.6" opacity="0.5"/>

 <rect x="40" y="710" width="150" height="58" rx="5" fill="#0f3460" stroke="#e94560" stroke-width="1.2"/>
 <text x="115" y="728" fill="#fff" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">📊 Dashboard</text>
 <text x="115" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Exposure KPIs</text>

 <rect x="205" y="710" width="150" height="58" rx="5" fill="#0f3460" stroke="#e94560" stroke-width="1.2"/>
 <text x="280" y="728" fill="#fff" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🕸️ Attack Map</text>
 <text x="280" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">ReactFlow visualization</text>

 <rect x="370" y="710" width="150" height="58" rx="5" fill="#0f3460" stroke="#e94560" stroke-width="1.2"/>
 <text x="445" y="728" fill="#fff" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🔍 Breach Sim</text>
 <text x="445" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Step-by-step paths</text>

 <rect x="535" y="710" width="150" height="58" rx="5" fill="#0f3460" stroke="#e94560" stroke-width="1.2"/>
 <text x="610" y="728" fill="#fff" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🚨 Findings</text>
 <text x="610" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Severity-ranked table</text>

 <rect x="700" y="710" width="150" height="58" rx="5" fill="#0f3460" stroke="#e94560" stroke-width="1.2"/>
 <text x="775" y="728" fill="#fff" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">🛠️ Remediation</text>
 <text x="775" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Ansible playbooks</text>

 <rect x="865" y="710" width="150" height="58" rx="5" fill="#0f3460" stroke="#e94560" stroke-width="1.2"/>
 <text x="940" y="728" fill="#fff" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">💬 Telegram</text>
 <text x="940" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Push alerts</text>

 <rect x="1030" y="710" width="150" height="58" rx="5" fill="#16213e" stroke="#38c6f4" stroke-width="1.2"/>
 <text x="1105" y="728" fill="#e0e0e0" font-size="10" font-family="system-ui, sans-serif" font-weight="600" text-anchor="middle">📡 Live Watch</text>
 <text x="1105" y="744" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Force-directed map</text>

 <!-- Arrow: Analysis → Output -->
 <line x1="600" y1="522" x2="600" y2="668" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead)"/>
 <rect x="608" y="630" width="80" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="648" y="642" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">$ at risk</text>

 <!-- Arrow markers -->
 <defs>
 <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" opacity="0.7"/>
 </marker>
 <marker id="arrow-dash" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="#f4d03f" opacity="0.8"/>
 </marker>
 </defs>
 </svg>
 <figcaption><strong>Figure 4.</strong> End-to-End Data Flow — five phases: DISCOVERY (agent, nmap, extension) feeds INGESTION (REST POST, validate, persist) which feeds ANALYSIS (graph build → Yen's shortest paths → price → aggregate). Events trigger live recompute; seven output surfaces surface dollar-at-risk to the analyst.</figcaption>
</figure>

### Request Lifecycle: Auth → Data → Response

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" role="img" aria-label="Request Lifecycle sequence: analyst logs in through Web UI to API Gateway, which validates JWT and queries service layer, database, and graph engine to return dashboard data">
 <title>Request Lifecycle</title>
 <desc>Sequence showing login flow (JWT issuance) then dashboard request flow through API Gateway, Service Layer, Database, and Graph Engine (NetworkX DiGraph + Yen's k-shortest)</desc>

 <!-- Background -->
 <rect width="1200" height="520" fill="#0a0a1a" rx="8"/>

 <!-- Column positions (actor left, then 5 participants) -->
 <!-- Actor: x=80 -->
 <!-- W: x=280, A: x=480, S: x=680, D: x=880, G: x=1080 -->

 <!-- Column header backgrounds -->
 <rect x="0" y="0" width="200" height="80" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.4"/>
 <text x="100" y="40" fill="#fff" font-size="12" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">👤 Analyst</text>
 <text x="100" y="60" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">Actor</text>

 <rect x="200" y="0" width="200" height="80" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="300" y="40" fill="#fff" font-size="12" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">🌐 Web UI</text>
 <text x="300" y="60" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">React + TypeScript</text>

 <rect x="400" y="0" width="200" height="80" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="500" y="40" fill="#fff" font-size="12" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">🖥️ API Gateway</text>
 <text x="500" y="60" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">FastAPI</text>

 <rect x="600" y="0" width="200" height="80" rx="8" fill="#0f3460" stroke="#e94560" stroke-width="1.5" opacity="0.25"/>
 <text x="700" y="40" fill="#fff" font-size="12" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">⚙️ Service Layer</text>
 <text x="700" y="60" fill="#ccc" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">14 services</text>

 <rect x="800" y="0" width="200" height="80" rx="8" fill="#16213e" stroke="#38c6f4" stroke-width="1.5" opacity="0.25"/>
 <text x="900" y="40" fill="#e0e0e0" font-size="12" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">🗄️ Database</text>
 <text x="900" y="60" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">PostgreSQL</text>

 <rect x="1000" y="0" width="200" height="80" rx="8" fill="#16213e" stroke="#f4d03f" stroke-width="1.5" opacity="0.25"/>
 <text x="1100" y="40" fill="#1a1a2e" font-size="12" font-family="system-ui, sans-serif" font-weight="700" text-anchor="middle">🕸️ Graph Engine</text>
 <text x="1100" y="60" fill="#1a1a2e" font-size="10" font-family="system-ui, sans-serif" font-style="italic" text-anchor="middle">NetworkX DiGraph</text>

 <!-- Activation bars (activation zones per participant) -->
 <!-- Web UI activation: y=80 to y=440 -->
 <rect x="210" y="80" width="180" height="360" rx="2" fill="#e94560" opacity="0.08"/>
 <!-- API Gateway activation: y=80 to y=500 -->
 <rect x="410" y="80" width="180" height="420" rx="2" fill="#e94560" opacity="0.08"/>
 <!-- Service Layer activation: y=80 to y=500 -->
 <rect x="610" y="80" width="180" height="420" rx="2" fill="#e94560" opacity="0.08"/>
 <!-- Database activation: y=80 to y=500 -->
 <rect x="810" y="80" width="180" height="420" rx="2" fill="#38c6f4" opacity="0.08"/>
 <!-- Graph Engine activation: y=80 to y=500 -->
 <rect x="1010" y="80" width="180" height="420" rx="2" fill="#f4d03f" opacity="0.08"/>

 <!-- Vertical lifelines -->
 <line x1="100" y1="80" x2="100" y2="500" stroke="#666" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
 <line x1="300" y1="80" x2="300" y2="500" stroke="#666" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
 <line x1="500" y1="80" x2="500" y2="500" stroke="#666" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
 <line x1="700" y1="80" x2="700" y2="500" stroke="#666" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
 <line x1="900" y1="80" x2="900" y2="500" stroke="#666" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>
 <line x1="1100" y1="80" x2="1100" y2="500" stroke="#666" stroke-width="1" stroke-dasharray="4,4" opacity="0.5"/>

 <!-- Helper: draw arrow with optional label -->
 <!-- solid arrow: sync call, dashed arrow: response -->

 <!-- Step 1: U→W Login -->
 <line x1="100" y1="120" x2="280" y2="120" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead-blue)"/>
 <rect x="125" y="106" width="120" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="185" y="118" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Login (email + password)</text>

 <!-- Step 2: W→A POST -->
 <line x1="320" y1="120" x2="480" y2="120" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead-blue)"/>
 <rect x="370" y="106" width="90" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="415" y="118" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">POST /api/v1/auth/login</text>

 <!-- Step 3: A→A internal -->
 <line x1="540" y1="120" x2="580" y2="120" stroke="#aaa" stroke-width="1" marker-end="url(#arrow-grey)" stroke-dasharray="3,3"/>
 <text x="600" y="124" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle" font-style="italic">Verify bcrypt hash</text>

 <!-- Step 4: A-->>W JWT response (dashed back) -->
 <line x1="480" y1="160" x2="320" y2="160" stroke="#38c6f4" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash-blue)"/>
 <rect x="370" y="146" width="130" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="435" y="158" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">JWT access (15m) + refresh (7d)</text>

 <!-- Step 5: W→A GET dashboard -->
 <line x1="320" y1="200" x2="480" y2="200" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead-blue)"/>
 <rect x="370" y="186" width="110" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="425" y="198" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">GET /api/v1/dashboard + token</text>

 <!-- Step 6: A→A internal -->
 <line x1="540" y1="200" x2="580" y2="200" stroke="#aaa" stroke-width="1" stroke-dasharray="3,3" marker-end="url(#arrow-grey)"/>
 <text x="590" y="204" fill="#aaa" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle" font-style="italic">Validate JWT + org membership</text>

 <!-- Step 7: A→S -->
 <line x1="620" y1="200" x2="680" y2="200" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#arrowhead-blue)"/>
 <rect x="638" y="186" width="80" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="678" y="198" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">get_dashboard(org_id)</text>

 <!-- Step 8: S→D -->
 <line x1="780" y1="200" x2="880" y2="200" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#arrowhead-yellow)"/>
 <rect x="798" y="186" width="90" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="843" y="198" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Query assets + findings</text>

 <!-- Step 9: D-->>S response -->
 <line x1="880" y1="240" x2="780" y2="240" stroke="#f4d03f" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash-yellow)"/>
 <text x="760" y="244" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Asset/finding rows</text>

 <!-- Step 10: S→G -->
 <line x1="780" y1="280" x2="1080" y2="280" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#arrowhead-yellow)"/>
 <rect x="870" y="266" width="90" height="16" rx="3" fill="#0a0a1a" opacity="0.9"/>
 <text x="915" y="278" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">build_graph(assets)</text>

 <!-- Step 11: G internal -->
 <line x1="1140" y1="280" x2="1180" y2="280" stroke="#aaa" stroke-width="1" stroke-dasharray="3,3" marker-end="url(#arrow-grey)"/>
 <text x="1184" y="284" fill="#aaa" font-size="9" font-family="system-ui, sans-serif" text-anchor="middle" font-style="italic">NetworkX DiGraph + Yen's</text>

 <!-- Step 12: G-->>S response -->
 <line x1="1080" y1="320" x2="780" y2="320" stroke="#f4d03f" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash-yellow)"/>
 <text x="850" y="324" fill="#f4d03f" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Attack paths + dollar prices</text>

 <!-- Step 13: S-->>A -->
 <line x1="680" y1="360" x2="620" y2="360" stroke="#38c6f4" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash-blue)"/>
 <text x="608" y="364" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Aggregated metrics + paths</text>

 <!-- Step 14: A-->>W -->
 <line x1="480" y1="400" x2="320" y2="400" stroke="#38c6f4" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash-blue)"/>
 <text x="350" y="404" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">JSON response</text>

 <!-- Step 15: W→U render -->
 <line x1="280" y1="440" x2="100" y2="440" stroke="#38c6f4" stroke-width="1" stroke-dasharray="6,3" marker-end="url(#arrow-dash-blue)"/>
 <text x="180" y="444" fill="#38c6f4" font-size="10" font-family="system-ui, sans-serif" text-anchor="middle">Render dashboard with KPIs</text>

 <!-- Activation bar borders (drawn after content so they sit behind) -->
 <!-- Already drawn as background rects above -->

 <!-- Marker definitions -->
 <defs>
 <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="#38c6f4" opacity="0.8"/>
 </marker>
 <marker id="arrowhead-yellow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="#f4d03f" opacity="0.8"/>
 </marker>
 <marker id="arrow-grey" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
 <polygon points="0 0, 8 3, 0 6" fill="#888" opacity="0.7"/>
 </marker>
 <marker id="arrow-dash-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="#38c6f4" opacity="0.6"/>
 </marker>
 <marker id="arrow-dash-yellow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
 <polygon points="0 0, 10 3.5, 0 7" fill="#f4d03f" opacity="0.6"/>
 </marker>
 </defs>
 </svg>
 <figcaption><strong>Figure 5.</strong> Request Lifecycle — the analyst logs in via the Web UI; the API Gateway validates credentials and issues a JWT. Subsequent dashboard requests carry the token through Service Layer, which queries PostgreSQL for assets and findings, then calls the Graph Engine (NetworkX DiGraph + Yen's k-shortest) to compute attack paths and dollar prices before returning aggregated metrics.</figcaption>
</figure>

---

## ⚙️ Backend Deep Dive

### Backend Service Topology

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 660" role="img" aria-label="Backend Service Topology: requests flow from Security and Auth through 16 Business Logic services to optional Demo Data seed generation">
 <defs>
 <marker id="ah" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#38c6f4"/></marker>
 <marker id="ah-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#e94560"/></marker>
 </defs>
 <rect width="940" height="660" fill="#0a0a1a" rx="6"/>
 <text x="470" y="32" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="700" fill="currentColor" letter-spacing="0.5">Backend Service Topology</text>

 <!-- SECURITY -->
 <rect x="18" y="52" width="195" height="290" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="115" y="74" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x1F510; SECURITY</text>
 <rect x="30" y="88" width="171" height="46" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="115" y="105" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">auth.py</text>
 <text x="115" y="119" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">JWT + bcrypt · login/refresh/me</text>
 <rect x="30" y="142" width="171" height="46" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="115" y="159" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">deps.py</text>
 <text x="115" y="173" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">get_current_user · rate limit</text>
 <rect x="30" y="196" width="171" height="46" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="115" y="213" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">errors.py</text>
 <text x="115" y="227" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">HTTPException handlers</text>
 <text x="115" y="260" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">every request enters here</text>
 <line x1="115" y1="265" x2="115" y2="275" stroke="#e94560" stroke-width="1.5" stroke-dasharray="3,2"/>
 <text x="115" y="290" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#e94560">entry gate</text>

 <!-- Arrow S → B -->
 <line x1="213" y1="175" x2="255" y2="175" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah)"/>
 <rect x="218" y="162" width="30" height="26" rx="3" fill="#0a0a1a" stroke="none"/>
 <text x="233" y="172" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">JWT</text>
 <text x="233" y="183" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">token</text>

 <!-- BUSINESS -->
 <rect x="255" y="52" width="530" height="590" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="520" y="74" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x2699;&#xFE0F; BUSINESS LOGIC — 16 Services</text>

 <!-- Row 1 -->
 <rect x="265" y="86" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="325" y="103" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">risk_engine.py</text>
 <text x="325" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Graph + node pricing</text>

 <rect x="393" y="86" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="453" y="103" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">attack_paths.py</text>
 <text x="453" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Yen's k-shortest paths</text>

 <rect x="521" y="86" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="581" y="103" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">impact.py</text>
 <text x="581" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Dollar × CVSS</text>

 <rect x="649" y="86" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="709" y="103" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">recompute.py</text>
 <text x="709" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Exposure on events</text>

 <!-- Row 2 -->
 <rect x="265" y="148" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="325" y="165" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">ingest.py</text>
 <text x="325" y="179" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Agent payload norm</text>

 <rect x="393" y="148" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="453" y="165" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">urltrust/</text>
 <text x="453" y="179" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">URL scoring · heuristic+ML</text>

 <rect x="521" y="148" width="120" height="54" rx="4" fill="#16213e" stroke="#f4d03f" stroke-width="2"/>
 <text x="581" y="165" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="#f4d03f">deepscan/</text>
 <text x="581" y="179" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">nmap · CVE lookup</text>

 <rect x="649" y="148" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="709" y="165" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">netconfig/</text>
 <text x="709" y="179" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Cisco config gen</text>

 <!-- Row 3 -->
 <rect x="265" y="210" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="325" y="227" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">live.py</text>
 <text x="325" y="241" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">mDNS + DNS device orch</text>

 <rect x="393" y="210" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="453" y="227" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">intel.py</text>
 <text x="453" y="241" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Threat feeds enrichment</text>

 <rect x="521" y="210" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="581" y="227" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">autoscan.py</text>
 <text x="581" y="241" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Scheduled · APScheduler</text>

 <rect x="649" y="210" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="709" y="227" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">hardening.py</text>
 <text x="709" y="241" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Ansible playbooks</text>

 <!-- Row 4 -->
 <rect x="265" y="272" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="325" y="289" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">telegram_alerts</text>
 <text x="325" y="303" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Bot notifications</text>

 <rect x="393" y="272" width="120" height="54" rx="4" fill="#16213e" stroke="#f4d03f" stroke-width="2"/>
 <text x="453" y="289" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="#f4d03f">ai/</text>
 <text x="453" y="303" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">LLM client + prompts</text>

 <rect x="521" y="272" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="581" y="289" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">accounts.py</text>
 <text x="581" y="303" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">User + org mgmt</text>

 <rect x="649" y="272" width="120" height="54" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="709" y="289" text-anchor="middle" font-family="monospace,sans-serif" font-size="9" font-weight="600" fill="currentColor">dashboard_svc</text>
 <text x="709" y="303" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.75">Metrics aggregation</text>

 <!-- Bottom note in business -->
 <text x="520" y="370" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.5">Each service is independently deployable and rate-limited</text>

 <!-- Arrow B → Seed -->
 <line x1="785" y1="210" x2="840" y2="210" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah)"/>
 <rect x="790" y="197" width="38" height="26" rx="3" fill="#0a0a1a" stroke="none"/>
 <text x="809" y="208" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">generates</text>
 <text x="809" y="219" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">seed data</text>

 <!-- SEED -->
 <rect x="840" y="52" width="88" height="130" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="884" y="74" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x1F331; SEED</text>
 <rect x="850" y="88" width="68" height="38" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="884" y="104" text-anchor="middle" font-family="monospace,sans-serif" font-size="10" font-weight="600" fill="currentColor">acme.py</text>
 <text x="884" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Acme Retail seed</text>
 <rect x="850" y="134" width="68" height="38" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="884" y="150" text-anchor="middle" font-family="monospace,sans-serif" font-size="10" font-weight="600" fill="currentColor">fixtures/</text>
 <text x="884" y="163" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">JSON scan data</text>

 <!-- Legend -->
 <rect x="18" y="560" width="910" height="70" rx="6" fill="#0f3460" stroke="currentColor" stroke-width="1" opacity="0.8"/>
 <rect x="28" y="575" width="12" height="12" rx="2" fill="#16213e" stroke="#f4d03f" stroke-width="2"/>
 <text x="48" y="586" font-family="system-ui,sans-serif" font-size="10" fill="#f4d03f" font-weight="600">Crown jewel services</text>
 <text x="28" y="605" font-family="system-ui,sans-serif" font-size="10" fill="currentColor" opacity="0.85">&#x2192; Security layer validates JWT + rate-limits every request before it reaches Business services.</text>
 <text x="28" y="620" font-family="system-ui,sans-serif" font-size="10" fill="currentColor" opacity="0.85">&#x2192; Business services can optionally write Demo Data seed files for onboarding new orgs.</text>
 </svg>
 <figcaption>Backend Service Topology — every API request passes through the Security layer (JWT auth, rate limiting, error handling) before reaching one of 16 Business Logic services; those services optionally generate Demo Data seed files for onboarding.</figcaption>
</figure>

---

## 🕸️ Attack Graph Engine

The core of Drishti. Every asset becomes a node, every reachability relationship becomes a directed edge, and graph algorithms find what matters.

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 720" role="img" aria-label="Attack Graph Engine: seven network assets become NetworkX DiGraph nodes with priced edges, then graph algorithms enumerate attack paths, score risks, and recommend remediation">
 <defs>
 <marker id="ah2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#38c6f4"/></marker>
 <marker id="ah2-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#e94560"/></marker>
 <marker id="ah2-gold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#f4d03f"/></marker>
 </defs>
 <rect width="940" height="720" fill="#0a0a1a" rx="6"/>
 <text x="470" y="32" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="700" fill="currentColor" letter-spacing="0.5">Attack Graph Engine</text>
 <text x="470" y="48" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Every asset becomes a node, every reachability relationship becomes a directed edge</text>

 <!-- INPUT panel -->
 <rect x="14" y="62" width="225" height="590" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="131" y="84" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x1F4E5; INPUT: Assets + Topology</text>

 <!-- Asset cards -->
 <rect x="24" y="98" width="205" height="32" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="34" y="110" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F310; Internet</text>
 <text x="34" y="123" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Entry point · untrusted</text>

 <rect x="24" y="138" width="205" height="36" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="34" y="152" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F504; DMZ · web.acme-retail.dev</text>
 <text x="34" y="165" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 7.5 · $45K</text>

 <rect x="24" y="182" width="205" height="36" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="34" y="196" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x2699;&#xFE0F; App Server · api.acme-retail.dev</text>
 <text x="34" y="209" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 9.8 · $180K</text>

 <rect x="24" y="226" width="205" height="36" rx="4" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="34" y="240" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">&#x1F48E; Crown Jewel · db.acme-retail.dev</text>
 <text x="34" y="253" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f" opacity="0.85">CVSS 9.1 · $500K</text>

 <rect x="24" y="270" width="205" height="36" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="34" y="284" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x2709;&#xFE0F; Mail Server · mail.acme-retail.dev</text>
 <text x="34" y="297" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 6.1 · $15K</text>

 <rect x="24" y="314" width="205" height="36" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="34" y="328" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F510; VPN Gateway · vpn.acme-retail.dev</text>
 <text x="34" y="341" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 7.8 · $90K</text>

 <rect x="24" y="358" width="205" height="36" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="34" y="372" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F4CA; Monitor · monitor.acme-retail.dev</text>
 <text x="34" y="385" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 4.3 · $8K</text>

 <!-- Arrow: Input flows into Graph -->
 <line x1="239" y1="280" x2="295" y2="280" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah2)"/>
 <text x="270" y="272" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">writes</text>
 <text x="270" y="292" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">nodes</text>

 <!-- GRAPH panel -->
 <rect x="295" y="62" width="215" height="590" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="402" y="84" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x1F5BC; GRAPH: NetworkX DiGraph</text>

 <!-- Graph diagram inside -->
 <!-- Node circles -->
 <circle cx="325" cy="120" r="12" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="325" y="124" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor">I</text>

 <circle cx="402" cy="110" r="12" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="402" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor">D</text>

 <circle cx="470" cy="140" r="12" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="470" y="144" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor">A</text>

 <circle cx="490" cy="200" r="14" fill="#0f3460" stroke="#f4d03f" stroke-width="2.5"/>
 <text x="490" y="204" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f" font-weight="700">DB</text>

 <circle cx="420" cy="230" r="12" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="420" y="234" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor">M</text>

 <circle cx="360" cy="210" r="12" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="360" y="214" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor">V</text>

 <circle cx="340" cy="260" r="12" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="340" y="264" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor">Mo</text>

 <!-- Edges between graph nodes -->
 <line x1="337" y1="120" x2="390" y2="112" stroke="#38c6f4" stroke-width="1.2" marker-end="url(#ah2)"/>
 <line x1="414" y1="112" x2="458" y2="134" stroke="#38c6f4" stroke-width="1.2" marker-end="url(#ah2)"/>
 <line x1="478" y1="146" x2="484" y2="186" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah2-red)"/>
 <line x1="358" y1="200" x2="484" y2="196" stroke="#38c6f4" stroke-width="1.2" marker-end="url(#ah2)"/>
 <line x1="360" y1="222" x2="360" y2="248" stroke="#38c6f4" stroke-width="1.2" marker-end="url(#ah2)"/>
 <line x1="340" y1="248" x2="416" y2="230" stroke="#38c6f4" stroke-width="1.2" marker-end="url(#ah2)"/>

 <text x="360" y="278" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.6">directed edges = reachability</text>

 <!-- Edges block -->
 <rect x="310" y="290" width="185" height="52" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="402" y="308" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">Edges: Reachability</text>
 <text x="402" y="322" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">DMZ→App→DB · VPN→App · VPN→Monitor</text>

 <!-- Pricing formula -->
 <rect x="310" y="350" width="185" height="62" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="402" y="368" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">Node Price = Σ(weighted)</text>
 <text x="402" y="384" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">CVSS × 0.40</text>
 <text x="402" y="398" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">+ Crit × 0.30 + Exp × 0.20 + Blast × 0.10</text>

 <!-- Arrow Graph → Algo -->
 <line x1="402" y1="425" x2="402" y2="455" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah2-red)"/>
 <text x="402" y="445" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">triggers</text>

 <!-- ALGO panel -->
 <rect x="295" y="458" width="215" height="180" rx="8" fill="#0f3460" stroke="currentColor" stroke-width="1.5"/>
 <text x="402" y="480" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#e94560">&#x1F52C; ALGO: Graph Algorithms</text>

 <rect x="305" y="494" width="195" height="40" rx="4" fill="#0a0a1a" stroke="#e94560" stroke-width="1.5"/>
 <text x="402" y="510" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#fff">Yen's k-Shortest Paths</text>
 <text x="402" y="524" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Enumerate all Internet→DB paths (k configurable)</text>

 <rect x="305" y="542" width="195" height="36" rx="4" fill="#0a0a1a" stroke="currentColor" stroke-width="1"/>
 <text x="402" y="558" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">Network Min-Cut</text>
 <text x="402" y="572" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Find critical route bottlenecks</text>

 <rect x="305" y="586" width="195" height="36" rx="4" fill="#0a0a1a" stroke="currentColor" stroke-width="1"/>
 <text x="402" y="602" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">Blast Radius</text>
 <text x="402" y="616" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Downstream impact per compromised node</text>

 <!-- Arrow Algo → Output -->
 <line x1="402" y1="638" x2="402" y2="660" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#ah2-gold)"/>
 <text x="402" y="654" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">writes</text>

 <!-- OUTPUT panel -->
 <rect x="295" y="662" width="215" height="48" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="402" y="684" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#f4d03f">&#x1F4E4; OUTPUT</text>
 <text x="402" y="700" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Attack Paths · Risk Scores · Remediation</text>

 <!-- Right column: Data flow summary -->
 <rect x="528" y="62" width="400" height="648" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="728" y="84" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor" opacity="0.7">Data Flow Summary</text>

 <!-- Flow lines -->
 <line x1="510" y1="280" x2="528" y2="280" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah2)"/>
 <text x="515" y="276" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">graph</text>
 <text x="515" y="288" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">created</text>

 <line x1="510" y1="548" x2="528" y2="548" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah2-red)"/>
 <text x="515" y="544" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#e94560">algorithms</text>
 <text x="515" y="556" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#e94560">run</text>

 <line x1="510" y1="680" x2="528" y2="680" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#ah2-gold)"/>
 <text x="515" y="676" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#f4d03f">results</text>
 <text x="515" y="688" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#f4d03f">emitted</text>

 <!-- Right side content blocks -->
 <rect x="538" y="98" width="180" height="120" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="628" y="116" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">&#x1F48E; Crown Jewel</text>
 <text x="628" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">db.acme-retail.dev</text>
 <text x="628" y="150" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">CVSS 9.1 · $500K</text>
 <text x="628" y="166" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Target of all attack paths</text>
 <text x="628" y="204" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">3 paths identified</text>
 <text x="628" y="218" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Min-cut isolates 1 critical link</text>

 <rect x="538" y="236" width="180" height="100" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="628" y="254" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#e94560">&#x1F4CA; Risk Scores</text>
 <text x="628" y="272" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Per-node dollar price</text>
 <text x="628" y="288" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Per-path total exposure</text>
 <text x="628" y="304" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Severity: Critical/High/Med</text>

 <rect x="538" y="344" width="180" height="90" rx="6" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="628" y="362" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F4DD; Remediation</text>
 <text x="628" y="380" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Priority-ranked by $ impact</text>
 <text x="628" y="396" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Block critical links first</text>
 <text x="628" y="412" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Harden DMZ → App path</text>

 <rect x="538" y="450" width="180" height="80" rx="6" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="628" y="468" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F6E1;&#xFE0F; Min-Cut Block</text>
 <text x="628" y="486" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Severs 1 link → breaks all</text>
 <text x="628" y="502" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">paths to crown jewel</text>
 <line x1="555" y1="516" x2="538" y2="516" stroke="#e94560" stroke-width="1.2" stroke-dasharray="3,2"/>
 <text x="545" y="530" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#e94560">cheapest defense</text>

 <!-- Key insight box -->
 <rect x="538" y="548" width="380" height="70" rx="6" fill="#0a0a1a" stroke="#e94560" stroke-width="1.5"/>
 <text x="728" y="566" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#e94560">&#x26A0;&#xFE0F; Key Insight</text>
 <text x="548" y="586" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Crown jewel (db.acme-retail.dev) has 3 incoming paths.</text>
 <text x="548" y="602" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Min-cut finds the single edge whose removal severs</text>
 <text x="548" y="618" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">all paths — the cheapest defense investment.</text>

 <!-- Legend -->
 <rect x="14" y="622" width="275" height="30" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <circle cx="30" cy="637" r="6" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="42" y="641" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Normal asset</text>
 <circle cx="115" cy="637" r="8" fill="#0f3460" stroke="#f4d03f" stroke-width="2.5"/>
 <text x="128" y="641" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">Crown jewel</text>
 <text x="210" y="637" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Edge thickness = risk weight</text>
 </svg>
 <figcaption>Attack Graph Engine — seven assets become nodes in a NetworkX directed graph with priced edges; Yen's algorithm enumerates all Internet-to-crown-jewel paths, min-cut finds the cheapest defense link, and blast-radius analysis quantifies per-node downstream impact.</figcaption>
</figure>

### Attack Path Enumeration

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 760" role="img" aria-label="Attack Path Enumeration: three distinct paths from Internet to the crown jewel database, with cumulative dollar exposure and severity ratings">
 <defs>
 <marker id="ah3" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#38c6f4"/></marker>
 <marker id="ah3-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#e94560"/></marker>
 <marker id="ah3-gold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#f4d03f"/></marker>
 </defs>
 <rect width="960" height="760" fill="#0a0a1a" rx="6"/>
 <text x="480" y="28" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="700" fill="currentColor" letter-spacing="0.5">Attack Path Enumeration</text>
 <text x="480" y="44" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Yen's k-shortest algorithm: three distinct Internet → Crown Jewel paths ranked by total dollar exposure</text>

 <!-- ======= PATH 1: Primary (3 hops) ======= -->
 <rect x="14" y="58" width="310" height="204" rx="8" fill="#16213e" stroke="#e94560" stroke-width="1.5"/>
 <text x="169" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#e94560">&#x1F3C6; Path 1 — Primary</text>
 <text x="169" y="93" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">3 hops · Internet → DMZ → App → Database</text>

 <!-- Node 1: Internet (source) -->
 <rect x="24" y="102" width="136" height="36" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="92" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F310; Internet</text>
 <text x="92" y="131" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Entry · untrusted</text>

 <!-- Hop badge -->
 <rect x="170" y="108" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="190" y="123" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 1</text>

 <!-- Node 2: DMZ -->
 <rect x="24" y="148" width="136" height="40" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="92" y="165" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F504; DMZ · web.acme-retail.dev</text>
 <text x="92" y="178" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 7.5 · $45K</text>

 <!-- Hop badge -->
 <rect x="170" y="158" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="190" y="173" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 2</text>

 <!-- Node 3: App Server -->
 <rect x="24" y="198" width="136" height="40" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="92" y="215" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x2699;&#xFE0F; App Server · api.acme-retail.dev</text>
 <text x="92" y="228" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 9.8 · $180K</text>

 <!-- Hop badge -->
 <rect x="170" y="208" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="190" y="223" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 3</text>

 <!-- Node 4: Crown Jewel -->
 <rect x="24" y="248" width="136" height="44" rx="4" fill="#0f3460" stroke="#f4d03f" stroke-width="3"/>
 <text x="92" y="264" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">&#x1F48E; Crown Jewel</text>
 <text x="92" y="277" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f" opacity="0.85">db.acme-retail.dev · $500K</text>

 <!-- Edge labels showing cumulative cost -->
 <text x="178" y="134" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">reach</text>
 <text x="178" y="180" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">reach</text>
 <text x="178" y="230" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">reach +</text>

 <!-- Arrow lines -->
 <line x1="110" y1="138" x2="110" y2="148" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah3)"/>
 <line x1="110" y1="188" x2="110" y2="198" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah3-red)"/>
 <line x1="110" y1="238" x2="110" y2="248" stroke="#e94560" stroke-width="2" marker-end="url(#ah3-red)"/>

 <!-- Result box -->
 <rect x="170" y="246" width="136" height="28" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="238" y="262" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#fff">$725K · CRITICAL</text>

 <!-- ======= PATH 2: Alternative (2 hops) ======= -->
 <rect x="326" y="58" width="310" height="174" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="481" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">&#x1F947; Path 2 — Alternative</text>
 <text x="481" y="93" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">2 hops · Internet → VPN → Database</text>

 <rect x="336" y="102" width="136" height="36" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="404" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F310; Internet</text>
 <text x="404" y="131" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Entry · untrusted</text>

 <rect x="482" y="102" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="502" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 1</text>

 <rect x="336" y="148" width="136" height="40" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="404" y="165" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F510; VPN Gateway · vpn.acme-retail.dev</text>
 <text x="404" y="178" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 7.8 · $90K</text>

 <rect x="482" y="158" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="502" y="173" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 2</text>

 <rect x="336" y="198" width="136" height="44" rx="4" fill="#0f3460" stroke="#f4d03f" stroke-width="3"/>
 <text x="404" y="214" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">&#x1F48E; Crown Jewel</text>
 <text x="404" y="227" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f" opacity="0.85">db.acme-retail.dev · $500K</text>

 <line x1="404" y1="138" x2="404" y2="148" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah3)"/>
 <line x1="404" y1="188" x2="404" y2="198" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah3-red)"/>

 <text x="448" y="134" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">reach</text>
 <text x="448" y="180" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">reach</text>

 <rect x="482" y="244" width="136" height="28" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="550" y="260" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#fff">$590K · CRITICAL</text>

 <!-- ======= PATH 3: Lateral (3 hops) ======= -->
 <rect x="638" y="58" width="310" height="218" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="793" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">&#x1F3C5; Path 3 — Lateral</text>
 <text x="793" y="93" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">3 hops · Internet → Mail → Monitor → VPN</text>

 <rect x="648" y="102" width="136" height="36" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="716" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F310; Internet</text>
 <text x="716" y="131" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Entry · untrusted</text>

 <rect x="794" y="102" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="814" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 1</text>

 <rect x="648" y="148" width="136" height="40" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="716" y="165" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x2709;&#xFE0F; Mail Server · mail.acme-retail.dev</text>
 <text x="716" y="178" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 6.1 · $15K</text>

 <rect x="794" y="158" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="814" y="173" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 2</text>

 <rect x="648" y="198" width="136" height="40" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="716" y="215" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="currentColor">&#x1F4CA; Monitor · monitor.acme-retail.dev</text>
 <text x="716" y="228" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">CVSS 4.3 · $8K</text>

 <rect x="794" y="208" width="40" height="24" rx="12" fill="#0a0a1a" stroke="none"/>
 <text x="814" y="223" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#e94560">HOP 3</text>

 <rect x="648" y="248" width="136" height="44" rx="4" fill="#0f3460" stroke="#f4d03f" stroke-width="3"/>
 <text x="716" y="264" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">&#x1F48E; Crown Jewel</text>
 <text x="716" y="277" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f" opacity="0.85">db.acme-retail.dev · $500K</text>

 <line x1="716" y1="138" x2="716" y2="148" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah3)"/>
 <line x1="716" y1="188" x2="716" y2="198" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah3)"/>
 <line x1="716" y1="238" x2="716" y2="248" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah3)"/>

 <text x="760" y="134" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">reach</text>
 <text x="760" y="180" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">reach</text>
 <text x="760" y="230" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">reach</text>

 <rect x="794" y="302" width="136" height="28" rx="4" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="862" y="318" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">$118K · HIGH</text>

 <!-- ======= Bottom section: Ranked summary + key insight ======= -->
 <rect x="14" y="276" width="934" height="180" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="480" y="298" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">&#x1F3C5; Ranked Results</text>

 <!-- Ranked bars -->
 <!-- Path 1 bar -->
 <rect x="24" y="310" width="280" height="28" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="1.5"/>
 <text x="50" y="328" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#fff">&#x1F947; Path 1</text>
 <text x="170" y="328" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#fff">$725K · CRITICAL</text>
 <text x="270" y="328" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Internet→DMZ→App→DB</text>

 <!-- Path 2 bar -->
 <rect x="24" y="346" width="220" height="28" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="1.5"/>
 <text x="50" y="364" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#fff">&#x1F948; Path 2</text>
 <text x="170" y="364" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#fff">$590K · CRITICAL</text>
 <text x="270" y="364" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Internet→VPN→DB</text>

 <!-- Path 3 bar -->
 <rect x="24" y="382" width="140" height="28" rx="4" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="50" y="400" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#f4d03f">&#x1F949; Path 3</text>
 <text x="170" y="400" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#f4d03f">$118K · HIGH</text>
 <text x="270" y="400" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Internet→Mail→Monitor→VPN</text>

 <!-- Cost mechanism diagram -->
 <rect x="330" y="310" width="280" height="130" rx="6" fill="#0a0a1a" stroke="#e94560" stroke-width="1"/>
 <text x="470" y="328" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#e94560">Dollar Cost Formula</text>
 <text x="340" y="352" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Each hop cost = Σ(CVSS×0.4,</text>
 <text x="340" y="366" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> Crit×0.3, Exp×0.2, Blast×0.1)</text>
 <text x="340" y="384" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Path Cost = Σ(hop costs) + Blast×CrownJewel</text>
 <text x="340" y="400" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Plus: breach cost + remediation cost</text>
 <text x="340" y="420" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">Path 1: $45K+$180K+$500K+blast = $725K</text>
 <text x="340" y="434" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">Path 2: $90K+$500K+blast = $590K</text>

 <!-- Defense priority block -->
 <rect x="626" y="310" width="304" height="130" rx="6" fill="#0a0a1a" stroke="#38c6f4" stroke-width="1"/>
 <text x="778" y="328" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#38c6f4">&#x1F6E1;&#xFE0F; Defense Priority</text>
 <text x="636" y="352" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">1. Harden App→DB link (blocks Path 1 + 2)</text>
 <text x="636" y="368" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">2. Block DMZ→App (reduces P1 by $725K)</text>
 <text x="636" y="384" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">3. Lock VPN gateway (blocks Path 2 + 3)</text>
 <text x="636" y="400" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">4. Harden Monitor→VPN link</text>
 <line x1="636" y1="416" x2="914" y2="416" stroke="#38c6f4" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.5"/>
 <text x="636" y="432" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">Blocking one link in Path 1 saves $725K —</text>
 <text x="636" y="446" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">highest remediation priority.</text>

 <!-- Footer insight -->
 <rect x="14" y="466" width="934" height="40" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="480" y="486" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="currentColor" opacity="0.85">Path 1 costs 6× Path 3 because crown jewel ($500K node price) dominates the sum — harden the App→DB edge first.</text>

 <!-- Legend -->
 <rect x="14" y="518" width="934" height="80" rx="6" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <rect x="24" y="532" width="14" height="14" rx="2" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="44" y="544" font-family="system-ui,sans-serif" font-size="10" fill="currentColor" opacity="0.85">Intermediate asset (CVSS + dollar value)</text>
 <rect x="24" y="554" width="14" height="14" rx="2" fill="#0f3460" stroke="#f4d03f" stroke-width="2.5"/>
 <text x="44" y="566" font-family="system-ui,sans-serif" font-size="10" fill="#f4d03f">Crown jewel (highest protection)</text>
 <rect x="24" y="576" width="60" height="14" rx="3" fill="#e94560" stroke="#ff6b6b" stroke-width="1.5"/>
 <text x="54" y="588" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#fff">CRITICAL</text>
 <rect x="90" y="576" width="60" height="14" rx="3" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="120" y="588" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#f4d03f">HIGH</text>
 </svg>
 <figcaption>Attack Path Enumeration — Yen's algorithm finds three distinct Internet-to-crown-jewel paths. Path 1 (Internet→DMZ→App→DB, $725K) is the highest-risk and gets the hardest priority; blocking the App→DB edge alone eliminates Paths 1 and 2.</figcaption>
</figure>

---

## 📊 Risk Scoring Model

<figure>
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 760" role="img" aria-label="Risk Scoring Model: four weighted risk inputs flow through a node-price formula and path-cost formula to produce node scores, dollar prices, and severity ratings">
 <defs>
 <marker id="ah4" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#38c6f4"/></marker>
 <marker id="ah4-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#e94560"/></marker>
 <marker id="ah4-gold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#f4d03f"/></marker>
 <marker id="ah4-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#22c55e"/></marker>
 </defs>
 <rect width="960" height="760" fill="#0a0a1a" rx="6"/>
 <text x="480" y="28" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="700" fill="currentColor" letter-spacing="0.5">Risk Scoring Model</text>
 <text x="480" y="44" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Four inputs, four weights → weighted formula → node price & path cost → three outputs</text>

 <!-- ======= SECTION 1: INPUTS (leftmost) ======= -->
 <rect x="14" y="58" width="200" height="640" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="114" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x1F4E5; INPUTS</text>
 <text x="114" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Each factor feeds a weight</text>

 <!-- F1: CVSS -->
 <rect x="24" y="108" width="180" height="54" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="114" y="126" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F4CB; CVSS Base Score</text>
 <text x="114" y="142" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">0.0 – 10.0</text>
 <text x="114" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.55">Industry standard vuln severity</text>

 <!-- F2: Criticality -->
 <rect x="24" y="172" width="180" height="54" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="114" y="190" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F48E; Asset Criticality</text>
 <text x="114" y="206" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">1× – 5× multiplier</text>
 <text x="114" y="220" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.55">Business impact factor</text>

 <!-- F3: Exposure -->
 <rect x="24" y="236" width="180" height="54" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="114" y="254" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F310; Exposure Score</text>
 <text x="114" y="270" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Public vs Segmented</text>
 <text x="114" y="284" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.55">Network accessibility</text>

 <!-- F4: Blast Radius -->
 <rect x="24" y="300" width="180" height="54" rx="4" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="114" y="318" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F4A5; Blast Radius</text>
 <text x="114" y="334" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.75">Downstream impact</text>
 <text x="114" y="348" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.55">Dependencies count × severity</text>

 <!-- ======= SECTION 2: WEIGHTS ======= -->
 <rect x="224" y="58" width="120" height="640" rx="8" fill="#0f0a0e" stroke="#e94560" stroke-width="1.5"/>
 <text x="284" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#e94560">&#x2696;&#xFE0F; WEIGHTS</text>
 <text x="284" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Fixed per-input</text>

 <!-- W1 -->
 <rect x="234" y="108" width="100" height="54" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="284" y="132" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="#fff">40%</text>
 <text x="284" y="152" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">CVSS weight</text>

 <!-- W2 -->
 <rect x="234" y="172" width="100" height="54" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="284" y="196" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="#fff">30%</text>
 <text x="284" y="216" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Crit weight</text>

 <!-- W3 -->
 <rect x="234" y="236" width="100" height="54" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="284" y="260" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="#fff">20%</text>
 <text x="284" y="280" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Exposure</text>

 <!-- W4 -->
 <rect x="234" y="300" width="100" height="54" rx="4" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="284" y="324" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="#fff">10%</text>
 <text x="284" y="344" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Blast</text>

 <!-- Arrows: Inputs → Weights -->
 <line x1="204" y1="135" x2="224" y2="135" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah4)"/>
 <text x="216" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">0.4</text>
 <line x1="204" y1="199" x2="224" y2="199" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah4)"/>
 <text x="216" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">0.3</text>
 <line x1="204" y1="263" x2="224" y2="263" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah4)"/>
 <text x="216" y="256" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">0.2</text>
 <line x1="204" y1="327" x2="224" y2="327" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah4)"/>
 <text x="216" y="320" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#38c6f4">0.1</text>

 <!-- Arrow Weights → Formulas -->
 <line x1="344" y1="380" x2="344" y2="410" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah4-red)"/>
 <text x="344" y="400" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">into</text>

 <!-- ======= SECTION 3: FORMULAS ======= -->
 <rect x="354" y="60" width="260" height="640" rx="8" fill="#16213e" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="484" y="82" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#f4d03f">&#x1F9EE; FORMULAS</text>
 <text x="484" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Weighted math engine</text>

 <!-- Node Price formula -->
 <rect x="364" y="108" width="240" height="120" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="484" y="130" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">Node Price</text>
 <text x="374" y="154" font-family="monospace,sans-serif" font-size="10" fill="currentColor" opacity="0.9">Price = (CVSS × 0.40)</text>
 <text x="374" y="170" font-family="monospace,sans-serif" font-size="10" fill="currentColor" opacity="0.9"> + (Crit × 0.30)</text>
 <text x="374" y="186" font-family="monospace,sans-serif" font-size="10" fill="currentColor" opacity="0.9"> + (Exp × 0.20)</text>
 <text x="374" y="202" font-family="monospace,sans-serif" font-size="10" fill="currentColor" opacity="0.9"> + (Blast × 0.10)</text>
 <text x="484" y="222" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">∈ [0, 10]</text>

 <!-- Mechanism label -->
 <rect x="374" y="232" width="220" height="28" rx="4" fill="#0a0a1a" stroke="#f4d03f" stroke-width="1"/>
 <text x="484" y="250" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">Higher = worse risk · drives dollar price</text>

 <!-- Path Cost formula -->
 <rect x="364" y="276" width="240" height="100" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="484" y="298" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">Path Cost</text>
 <text x="374" y="322" font-family="monospace,sans-serif" font-size="10" fill="currentColor" opacity="0.9">Cost = Σ(Exploit Cost)</text>
 <text x="374" y="338" font-family="monospace,sans-serif" font-size="10" fill="currentColor" opacity="0.9"> + Blast × CrownJewel</text>
 <text x="374" y="354" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.75">plus breach + remediation</text>

 <!-- Mechanism label -->
 <rect x="374" y="382" width="220" height="28" rx="4" fill="#0a0a1a" stroke="#f4d03f" stroke-width="1"/>
 <text x="484" y="400" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">Sum of all hop prices · crowns add blast</text>

 <!-- Example calculation -->
 <rect x="364" y="418" width="240" height="88" rx="6" fill="#0a0a1a" stroke="#38c6f4" stroke-width="1"/>
 <text x="484" y="436" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#38c6f4">&#x1F4DD; Worked Example</text>
 <text x="374" y="454" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Node(DB) = (9.1×0.4)</text>
 <text x="374" y="468" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> + (5×3.0×0.3) + … ≈ $500K</text>
 <text x="374" y="482" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Node(Monitor) = $8K (low all-round)</text>
 <text x="374" y="496" font-family="monospace,sans-serif" font-size="9" fill="#f4d03f">Path(3-hop) = $8K+$15K+$90K+$500K+blast</text>
 <text x="374" y="504" font-family="monospace,sans-serif" font-size="9" fill="#f4d03f"> ≈ $118K or $725K</text>

 <!-- Arrow Formulas → Output -->
 <line x1="484" y1="520" x2="484" y2="560" stroke="#f4d03f" stroke-width="2" marker-end="url(#ah4-gold)"/>
 <text x="484" y="546" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#f4d03f">writes</text>

 <!-- ======= SECTION 4: OUTPUTS ======= -->
 <rect x="624" y="58" width="200" height="640" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="724" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38c6f4">&#x1F4E4; OUTPUTS</text>
 <text x="724" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.6">Per-node and per-path scores</text>

 <!-- Arrow from formula section to output section -->
 <line x1="614" y1="280" x2="624" y2="280" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah4)"/>

 <!-- O1: Node Score -->
 <rect x="634" y="108" width="180" height="80" rx="6" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="724" y="130" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F3AF; Node Score</text>
 <text x="724" y="152" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.8">0 – 10 scale</text>
 <text x="724" y="166" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Directly from formula above</text>
 <text x="724" y="180" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.55">Used for ranking nodes</text>

 <!-- Bar chart showing score range -->
 <rect x="644" y="184" width="160" height="16" rx="2" fill="#0a0a1a" stroke="none"/>
 <rect x="644" y="184" width="130" height="16" rx="2" fill="#22c55e"/>
 <text x="724" y="196" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#fff">Low</text>
 <rect x="774" y="184" width="10" height="16" rx="1" fill="#f4d03f"/>
 <text x="784" y="196" font-family="system-ui,sans-serif" font-size="8" fill="#f4d03f">Med</text>
 <rect x="784" y="184" width="10" height="16" rx="1" fill="#e94560"/>
 <text x="800" y="196" font-family="system-ui,sans-serif" font-size="8" fill="#e94560">High</text>

 <!-- O2: Dollar Price -->
 <rect x="634" y="212" width="180" height="80" rx="6" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="724" y="234" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F4B0; Dollar Price</text>
 <text x="724" y="256" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.8">$0 – $1M+ per node</text>
 <text x="724" y="270" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Score × business context ×</text>
 <text x="724" y="284" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">remediation cost estimate</text>

 <!-- O3: Severity -->
 <rect x="634" y="300" width="180" height="80" rx="6" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="724" y="322" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x26A0;&#xFE0F; Severity</text>
 <text x="724" y="344" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.8">Critical / High / Med / Low</text>
 <text x="724" y="358" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Score bucketed to 4 bands</text>
 <text x="724" y="372" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.55">Drives alert threshold</text>

 <!-- Severity bands -->
 <rect x="644" y="378" width="160" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1"/>
 <rect x="644" y="378" width="20" height="14" rx="2" fill="#22c55e"/>
 <text x="654" y="390" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#fff">L</text>
 <rect x="664" y="378" width="30" height="14" rx="2" fill="#f4d03f"/>
 <text x="679" y="390" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#1a1a2e">M</text>
 <rect x="694" y="378" width="40" height="14" rx="2" fill="#e94560"/>
 <text x="714" y="390" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#fff">H</text>
 <rect x="734" y="378" width="50" height="14" rx="2" fill="#dc2626"/>
 <text x="759" y="390" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#fff">C</text>
 <text x="799" y="390" font-family="system-ui,sans-serif" font-size="8" fill="currentColor" opacity="0.5">4 bands</text>

 <!-- ======= Bottom section: example node price and blast radius effect ======= -->
 <rect x="14" y="300" width="936" height="310" rx="8" fill="#16213e" stroke="currentColor" stroke-width="1.5"/>
 <text x="482" y="322" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">&#x1F4CA; How the Formula Produces Dollar Values</text>

 <!-- Mechanism: Node price -->
 <rect x="24" y="334" width="300" height="120" rx="6" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="174" y="352" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#38c6f4">&#x1F4CB; Step 1: Node Price</text>
 <text x="34" y="372" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Each node gets a score 0–10:</text>
 <text x="34" y="388" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> CVSS 9.1 × 0.40 = 3.64</text>
 <text x="34" y="404" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> Crit 5.0 × 0.30 = 1.50</text>
 <text x="34" y="420" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> Exp 4.0 × 0.20 = 0.80</text>
 <text x="34" y="436" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> Blast 3.0 × 0.10 = 0.30</text>
 <text x="34" y="450" font-family="monospace,sans-serif" font-size="10" fill="#f4d03f" font-weight="600"> Total = 6.24 → $500K (DB)</text>

 <!-- Arrow to dollar conversion -->
 <line x1="324" y1="380" x2="344" y2="380" stroke="#38c6f4" stroke-width="1.5" marker-end="url(#ah4)"/>
 <text x="338" y="374" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">×$</text>
 <text x="338" y="388" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#38c6f4">factor</text>

 <!-- Mechanism: Blast Radius amplification -->
 <rect x="354" y="334" width="260" height="120" rx="6" fill="#0f3460" stroke="#e94560" stroke-width="1.5"/>
 <text x="482" y="352" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#e94560">&#x1F4A5; Step 2: Blast Radius</text>
 <text x="364" y="372" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Compromising node X also:</text>
 <text x="364" y="388" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> · Counts all downstream nodes</text>
 <text x="364" y="404" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> · Multiplies by their prices</text>
 <text x="364" y="420" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85"> · If DB is downstream → adds $500K</text>
 <text x="364" y="436" font-family="monospace,sans-serif" font-size="9" fill="#f4d03f">Blast(DB) = $500K × count($)</text>
 <text x="364" y="450" font-family="monospace,sans-serif" font-size="9" fill="#f4d03f">Path cost inflates dramatically</text>

 <!-- Arrow blast → path -->
 <line x1="614" y1="394" x2="624" y2="394" stroke="#e94560" stroke-width="1.5" marker-end="url(#ah4-red)"/>
 <text x="618" y="388" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#e94560">adds</text>

 <!-- Mechanism: Path cost -->
 <rect x="624" y="334" width="160" height="120" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="1.5"/>
 <text x="704" y="352" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#f4d03f">&#x1F4C8; Step 3: Path Cost</text>
 <text x="634" y="372" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Σ(node prices) along path</text>
 <text x="634" y="388" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">+ blast × crown jewel</text>
 <text x="634" y="404" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">+ breach cost</text>
 <text x="634" y="420" font-family="monospace,sans-serif" font-size="9" fill="currentColor" opacity="0.85">+ remediation estimate</text>
 <text x="634" y="440" font-family="monospace,sans-serif" font-size="10" fill="#f4d03f" font-weight="600">P1 = $45K+$180K+$500K</text>
 <text x="634" y="454" font-family="monospace,sans-serif" font-size="10" fill="#f4d03f" font-weight="600"> + blast = $725K</text>

 <!-- Severity derivation -->
 <rect x="794" y="334" width="160" height="100" rx="6" fill="#0f3460" stroke="#38c6f4" stroke-width="1.5"/>
 <text x="874" y="352" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#38c6f4">&#x26A0;&#xFE0F; Step 4: Severity</text>
 <text x="804" y="372" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Node score 8.0+ → Critical</text>
 <text x="804" y="388" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Path cost >$500K → Critical</text>
 <text x="804" y="404" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">$100K–$500K → High</text>
 <text x="804" y="420" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">&lt;$100K → Medium</text>

 <!-- Footer summary -->
 <rect x="14" y="618" width="936" height="68" rx="6" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <text x="482" y="638" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">&#x1F4A1; Key Takeaway</text>
 <text x="24" y="658" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">CVSS × 0.40 + Criticality × 0.30 + Exposure × 0.20 + Blast × 0.10 = Node Score (0–10). Multiply by business context to get Dollar Price.</text>
 <text x="24" y="674" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Path Cost = Σ(node prices) + blast × crown jewel + breach + remediation. Severity bands convert scores to alert thresholds.</text>

 <!-- Legend -->
 <rect x="14" y="700" width="936" height="40" rx="4" fill="#0f3460" stroke="currentColor" stroke-width="1"/>
 <rect x="24" y="714" width="16" height="12" rx="2" fill="#0f3460" stroke="#38c6f4" stroke-width="2"/>
 <text x="44" y="724" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Input / Output block</text>
 <rect x="120" y="714" width="16" height="12" rx="2" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
 <text x="140" y="724" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Weight block</text>
 <rect x="210" y="714" width="16" height="12" rx="2" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
 <text x="230" y="724" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.85">Formula block</text>
 <text x="310" y="724" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="currentColor" opacity="0.7">Arrow label = data carried (weight value, 'into', 'writes', 'adds')</text>
 </svg>
 <figcaption>Risk Scoring Model — four inputs (CVSS, Criticality, Exposure, Blast Radius) are weighted at 40/30/20/10 and fed into the Node Price formula; Path Cost sums hop prices plus blast-radius amplification; outputs are a 0–10 Node Score, Dollar Price ($0–$1M+), and Severity band (Critical/High/Med/Low).</figcaption>
</figure>

---

## 🔄 Recompute & Exposure Tracking

<figure>
<figcaption><strong>Recompute &amp; Exposure Tracking</strong> — five graph-mutating events fan in to a seven-step pipeline that re-prices every INTERNET &rarr; crown-jewel path and re-emits dashboard metrics.</figcaption>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 720" role="img" aria-label="Five trigger events feed a seven-step recompute pipeline that updates five dashboard metrics.">
<defs>
<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="currentColor"/></marker>
<marker id="arrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#e94560"/></marker>
<marker id="arrowGold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#f4d03f"/></marker>
</defs>

<!-- Section labels -->
<g font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="currentColor">
<text x="120" y="28" text-anchor="middle" font-weight="700">Trigger Events</text>
<text x="540" y="28" text-anchor="middle" font-weight="700">Recompute Pipeline &middot; 7 Steps</text>
<text x="920" y="28" text-anchor="middle" font-weight="700">Dashboard Results</text>
</g>

<!-- Trigger column -->
<rect x="30" y="60" width="180" height="46" rx="6" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
<text x="120" y="78" text-anchor="middle" fill="#fff" font="600 12px ui-sans-serif, system-ui, sans-serif">Finding Resolved</text>
<text x="120" y="94" text-anchor="middle" fill="#fff" opacity="0.85" font="11px ui-sans-serif, system-ui, sans-serif">graph edge closes</text>

<rect x="30" y="180" width="180" height="46" rx="6" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
<text x="120" y="198" text-anchor="middle" fill="#fff" font="600 12px ui-sans-serif, system-ui, sans-serif">New Finding</text>
<text x="120" y="214" text-anchor="middle" fill="#fff" opacity="0.85" font="11px ui-sans-serif, system-ui, sans-serif">CVE attached to asset</text>

<rect x="30" y="300" width="180" height="46" rx="6" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
<text x="120" y="318" text-anchor="middle" fill="#fff" font="600 12px ui-sans-serif, system-ui, sans-serif">New Asset</text>
<text x="120" y="334" text-anchor="middle" fill="#fff" opacity="0.85" font="11px ui-sans-serif, system-ui, sans-serif">node added to graph</text>

<rect x="30" y="420" width="180" height="46" rx="6" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
<text x="120" y="438" text-anchor="middle" fill="#fff" font="600 12px ui-sans-serif, system-ui, sans-serif">Vuln Patched</text>
<text x="120" y="454" text-anchor="middle" fill="#fff" opacity="0.85" font="11px ui-sans-serif, system-ui, sans-serif">node risk recalibrated</text>

<rect x="30" y="540" width="180" height="46" rx="6" fill="#e94560" stroke="#ff6b6b" stroke-width="2"/>
<text x="120" y="558" text-anchor="middle" fill="#fff" font="600 12px ui-sans-serif, system-ui, sans-serif">Asset Removed</text>
<text x="120" y="574" text-anchor="middle" fill="#fff" opacity="0.85" font="11px ui-sans-serif, system-ui, sans-serif">graph re-prunes</text>

<!-- Pipeline: 7 steps -->
<rect x="320" y="60" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="80" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">1</text>
<text x="400" y="80" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Load Org Assets</text>
<text x="400" y="96" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">hydrate every node in the org's DiGraph</text>

<rect x="320" y="150" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="170" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">2</text>
<text x="400" y="170" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Rebuild NetworkX</text>
<text x="400" y="186" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">construct directed graph from loaded nodes</text>

<rect x="320" y="240" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="260" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">3</text>
<text x="400" y="260" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Yen's k-Shortest Paths</text>
<text x="400" y="276" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">enumerate INTERNET &rarr; every crown jewel</text>

<rect x="320" y="330" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="350" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">4</text>
<text x="400" y="350" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Price Each Path</text>
<text x="400" y="366" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">$exposure = &Sigma;(CVSS &times; blast-radius)</text>

<rect x="320" y="420" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="440" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">5</text>
<text x="400" y="440" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Min-Cut Analysis</text>
<text x="400" y="456" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">identify chokepoints whose removal breaks paths</text>

<rect x="320" y="510" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="530" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">6</text>
<text x="400" y="530" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Aggregate Exposure</text>
<text x="400" y="546" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">union of all priced paths &rarr; total $ at risk</text>

<rect x="320" y="600" width="440" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="620" fill="currentColor" font="700 12px ui-sans-serif, system-ui, sans-serif">7</text>
<text x="400" y="620" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Store + Emit</text>
<text x="400" y="636" fill="currentColor" opacity="0.75" font="11px ui-sans-serif, system-ui, sans-serif">persist metrics, publish over WebSocket</text>

<!-- Results: 5 gold nodes -->
<rect x="820" y="60" width="240" height="46" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
<text x="940" y="78" text-anchor="middle" fill="#f4d03f" font="600 12px ui-sans-serif, system-ui, sans-serif">Total Exposure</text>
<text x="940" y="94" text-anchor="middle" fill="#f4d03f" opacity="0.8" font="11px ui-sans-serif, system-ui, sans-serif">aggregate $ at risk</text>

<rect x="820" y="180" width="240" height="46" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
<text x="940" y="198" text-anchor="middle" fill="#f4d03f" font="600 12px ui-sans-serif, system-ui, sans-serif">Top Risk Path</text>
<text x="940" y="214" text-anchor="middle" fill="#f4d03f" opacity="0.8" font="11px ui-sans-serif, system-ui, sans-serif">highest-priced route</text>

<rect x="820" y="300" width="240" height="46" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
<text x="940" y="318" text-anchor="middle" fill="#f4d03f" font="600 12px ui-sans-serif, system-ui, sans-serif">Crown Jewels</text>
<text x="940" y="334" text-anchor="middle" fill="#f4d03f" opacity="0.8" font="11px ui-sans-serif, system-ui, sans-serif">critical endpoints at risk</text>

<rect x="820" y="420" width="240" height="46" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
<text x="940" y="438" text-anchor="middle" fill="#f4d03f" font="600 12px ui-sans-serif, system-ui, sans-serif">Exposure Trend</text>
<text x="940" y="454" text-anchor="middle" fill="#f4d03f" opacity="0.8" font="11px ui-sans-serif, system-ui, sans-serif">delta vs previous compute</text>

<rect x="820" y="540" width="240" height="46" rx="6" fill="#0f3460" stroke="#f4d03f" stroke-width="2"/>
<text x="940" y="558" text-anchor="middle" fill="#f4d03f" font="600 12px ui-sans-serif, system-ui, sans-serif">Open Findings</text>
<text x="940" y="574" text-anchor="middle" fill="#f4d03f" opacity="0.8" font="11px ui-sans-serif, system-ui, sans-serif">severity-ranked count</text>

<!-- Trigger funnel -->
<g fill="none" stroke="#e94560" stroke-width="1.5">
<path d="M210,83 L320,83" marker-end="url(#arrowRed)"/>
<path d="M210,203 L320,97" marker-end="url(#arrowRed)"/>
<path d="M210,323 L320,108" marker-end="url(#arrowRed)"/>
<path d="M210,443 L320,119" marker-end="url(#arrowRed)"/>
<path d="M210,563 L320,130" marker-end="url(#arrowRed)"/>
</g>
<text x="265" y="73" text-anchor="middle" fill="#e94560" font="11px ui-sans-serif, system-ui, sans-serif">fires</text>

<!-- Pipeline chain -->
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M540,106 L540,150" marker-end="url(#arrow)"/>
<path d="M540,196 L540,240" marker-end="url(#arrow)"/>
<path d="M540,286 L540,330" marker-end="url(#arrow)"/>
<path d="M540,376 L540,420" marker-end="url(#arrow)"/>
<path d="M540,466 L540,510" marker-end="url(#arrow)"/>
<path d="M540,556 L540,600" marker-end="url(#arrow)"/>
</g>

<!-- Step 7 fans out -->
<g fill="none" stroke="#f4d03f" stroke-width="1.5">
<path d="M760,623 L820,83" marker-end="url(#arrowGold)"/>
<path d="M760,623 L820,203" marker-end="url(#arrowGold)"/>
<path d="M760,623 L820,323" marker-end="url(#arrowGold)"/>
<path d="M760,623 L820,443" marker-end="url(#arrowGold)"/>
<path d="M760,623 L820,563" marker-end="url(#arrowGold)"/>
</g>
<text x="790" y="540" text-anchor="middle" fill="#f4d03f" font="11px ui-sans-serif, system-ui, sans-serif">publishes</text>
</svg>
</figure>

---

## 🔐 Authentication & Security

<figure>
<figcaption><strong>Authentication &amp; Security</strong> &mdash; credentials enter the Web UI, the API verifies a bcrypt-12 hash against the database row, mints a short-lived JWT paired with a refresh token, and every subsequent request re-presents that JWT as a Bearer header.</figcaption>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 820" role="img" aria-label="Vertical sequence diagram of login, bcrypt verification, JWT issuance, and bearer-token reuse.">
<defs>
<marker id="seqArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="currentColor"/></marker>
<marker id="seqArrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#e94560"/></marker>
<marker id="seqArrowGold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#f4d03f"/></marker>
</defs>

<!-- Lifelines -->
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45">
<line x1="140" y1="120" x2="140" y2="780"/>
<line x1="380" y1="120" x2="380" y2="780"/>
<line x1="620" y1="120" x2="620" y2="780"/>
<line x1="860" y1="120" x2="860" y2="780"/>
</g>

<!-- Actor header boxes -->
<g>
<rect fill="#1a1a2e" stroke="currentColor" stroke-width="1.5" x="80" y="60" width="120" height="44" rx="8"/>
<text x="140" y="78" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">User</text>
<text x="140" y="94" text-anchor="middle" fill="currentColor" opacity="0.7" font="10px ui-sans-serif, system-ui, sans-serif">person at keyboard</text>

<rect fill="#1a1a2e" stroke="currentColor" stroke-width="1.5" x="320" y="60" width="120" height="44" rx="8"/>
<text x="380" y="78" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Web UI</text>
<text x="380" y="94" text-anchor="middle" fill="currentColor" opacity="0.7" font="10px ui-sans-serif, system-ui, sans-serif">React SPA</text>

<rect fill="#1a1a2e" stroke="currentColor" stroke-width="1.5" x="560" y="60" width="120" height="44" rx="8"/>
<text x="620" y="78" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">API</text>
<text x="620" y="94" text-anchor="middle" fill="currentColor" opacity="0.7" font="10px ui-sans-serif, system-ui, sans-serif">FastAPI</text>

<rect fill="#1a1a2e" stroke="currentColor" stroke-width="1.5" x="800" y="60" width="120" height="44" rx="8"/>
<text x="860" y="78" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Database</text>
<text x="860" y="94" text-anchor="middle" fill="currentColor" opacity="0.7" font="10px ui-sans-serif, system-ui, sans-serif">Postgres &middot; users</text>
</g>

<!-- Step 1: User -> Web UI -->
<g>
<circle cx="140" cy="150" r="11" fill="currentColor"/>
<text x="140" y="154" text-anchor="middle" fill="#0a0a1a" font="700 11px ui-sans-serif, system-ui, sans-serif">1</text>
<line x1="155" y1="150" x2="370" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#seqArrow)"/>
<text x="190" y="142" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">enter email + password</text>
</g>

<!-- Step 2: Web UI -> API -->
<g>
<circle cx="380" cy="200" r="11" fill="currentColor"/>
<text x="380" y="204" text-anchor="middle" fill="#0a0a1a" font="700 11px ui-sans-serif, system-ui, sans-serif">2</text>
<line x1="390" y1="200" x2="610" y2="200" stroke="currentColor" stroke-width="1.5" marker-end="url(#seqArrow)"/>
<text x="430" y="192" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">POST /api/v1/auth/login</text>
<text x="430" y="218" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">{email, password}</text>
</g>

<!-- Step 3: API -> DB -->
<g>
<circle cx="620" cy="250" r="11" fill="currentColor"/>
<text x="620" y="254" text-anchor="middle" fill="#0a0a1a" font="700 11px ui-sans-serif, system-ui, sans-serif">3</text>
<line x1="630" y1="250" x2="850" y2="250" stroke="currentColor" stroke-width="1.5" marker-end="url(#seqArrow)"/>
<text x="670" y="242" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">SELECT * FROM users WHERE email</text>
</g>

<!-- Step 4: DB -> API (dashed return) -->
<g>
<circle cx="860" cy="300" r="11" fill="currentColor"/>
<text x="860" y="304" text-anchor="middle" fill="#0a0a1a" font="700 11px ui-sans-serif, system-ui, sans-serif">4</text>
<line x1="850" y1="300" x2="630" y2="300" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#seqArrow)"/>
<text x="670" y="292" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">user row incl. bcrypt hash</text>
</g>

<!-- Step 5: API self bcrypt.verify -->
<g>
<rect x="560" y="330" width="120" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="620" y="350" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">bcrypt.verify()</text>
<text x="620" y="364" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">12 rounds &middot; constant-time</text>
<line x1="620" y1="370" x2="620" y2="395" stroke="currentColor" stroke-width="1.5" marker-end="url(#seqArrow)"/>
<text x="630" y="388" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">continue</text>
</g>

<!-- Step 6: API self create JWT -->
<g>
<rect x="560" y="395" width="120" height="40" rx="6" fill="none" stroke="#f4d03f" stroke-width="1.5"/>
<text x="620" y="415" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">create JWT pair</text>
<text x="620" y="429" text-anchor="middle" fill="#f4d03f" font="11px ui-sans-serif, system-ui, sans-serif">access 15m &middot; refresh 7d</text>
</g>

<!-- Decision: valid vs invalid -->
<g>
<line x1="620" y1="435" x2="620" y2="470" stroke="currentColor" stroke-width="1.5"/>
<polygon points="615,460 625,460 620,470" fill="currentColor"/>
</g>

<!-- Step 7a: valid -->
<g>
<circle cx="620" cy="500" r="11" fill="#38c6f4"/>
<text x="620" y="504" text-anchor="middle" fill="#0a0a1a" font="700 11px ui-sans-serif, system-ui, sans-serif">5</text>
<line x1="610" y1="500" x2="390" y2="500" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#seqArrowGold)"/>
<text x="430" y="492" fill="#f4d03f" font="12px ui-sans-serif, system-ui, sans-serif">{access_token, refresh_token, org}</text>
</g>

<!-- Step 7b: invalid (red dashed branch) -->
<g>
<line x1="620" y1="475" x2="850" y2="475" stroke="#e94560" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#seqArrowRed)"/>
<text x="680" y="467" fill="#e94560" font="12px ui-sans-serif, system-ui, sans-serif">401 Unauthorized</text>
</g>

<!-- Step 8: Web UI stores tokens -->
<g>
<rect x="320" y="540" width="120" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="380" y="560" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">store tokens</text>
<text x="380" y="574" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">memory + httpOnly cookie</text>
</g>

<!-- Step 9: Web UI -> API: authenticated request -->
<g>
<circle cx="380" cy="620" r="11" fill="currentColor"/>
<text x="380" y="624" text-anchor="middle" fill="#0a0a1a" font="700 11px ui-sans-serif, system-ui, sans-serif">6</text>
<line x1="390" y1="620" x2="610" y2="620" stroke="currentColor" stroke-width="1.5" marker-end="url(#seqArrow)"/>
<text x="430" y="612" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">GET /api/v1/dashboard</text>
<text x="430" y="638" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Authorization: Bearer &lt;jwt&gt;</text>
</g>

<!-- Step 10: API verifies JWT -->
<g>
<rect x="560" y="660" width="120" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="620" y="678" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">JWT.decode()</text>
<text x="620" y="692" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">verify signature &middot; check org</text>
</g>

<!-- Step 11: API -> Web UI: protected data -->
<g>
<line x1="610" y1="715" x2="390" y2="715" stroke="currentColor" stroke-width="1.5" marker-end="url(#seqArrow)"/>
<text x="430" y="707" fill="currentColor" font="12px ui-sans-serif, system-ui, sans-serif">protected payload (Pydantic JSON)</text>
</g>

<!-- Footnote bar -->
<g>
<rect x="40" y="740" width="1020" height="50" rx="6" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<text x="60" y="760" fill="currentColor" opacity="0.7" font="italic 11px ui-sans-serif, system-ui, sans-serif">Notes</text>
<text x="60" y="776" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Every request carries a Bearer JWT; rate-limited per org. Passwords: bcrypt 12 rounds, never returned in responses.</text>
</g>
</svg>
</figure>

---

## 🚀 Deployment Architecture

<figure>
<figcaption><strong>Deployment Architecture</strong> &mdash; GitHub Actions runs tests then publishes a Docker image; the same image is consumed by the local dev stack (uvicorn + vite) and by production (Gunicorn/Uvicorn behind Nginx, with PostgreSQL, Redis, and APScheduler).</figcaption>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 660" role="img" aria-label="CI/CD pipeline feeds the same Docker image into development and production topologies.">
<defs>
<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="currentColor"/></marker>
<marker id="arrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#e94560"/></marker>
</defs>

<!-- CI/CD cluster (top) -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="40" y="40" width="1000" height="120" rx="10"/>
<text x="60" y="62" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">CI / CD</text>

<!-- GH Actions -->
<rect fill="none" stroke="#f4d03f" stroke-width="1.5" x="80" y="80" width="160" height="60" rx="8"/>
<text x="160" y="103" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">GitHub Actions</text>
<text x="160" y="120" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">triggered by push / PR</text>

<!-- Test -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="310" y="80" width="160" height="60" rx="8"/>
<text x="390" y="103" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">pytest + Vitest</text>
<text x="390" y="120" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">unit &middot; integration</text>

<!-- Docker Build -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="540" y="80" width="160" height="60" rx="8"/>
<text x="620" y="103" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Docker Build</text>
<text x="620" y="120" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">multi-stage images</text>

<!-- Deploy -->
<rect fill="none" stroke="#e94560" stroke-width="1.5" x="770" y="80" width="220" height="60" rx="8"/>
<text x="880" y="103" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Deploy</text>
<text x="880" y="120" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">rolls new image to hosts</text>

<!-- DEV cluster (bottom-left) -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="40" y="200" width="320" height="380" rx="10"/>
<text x="60" y="222" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">Development</text>

<!-- uvicorn -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="80" y="250" width="240" height="56" rx="8"/>
<text x="200" y="273" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">uvicorn --reload</text>
<text x="200" y="290" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">FastAPI hot-reload on save</text>

<!-- vite -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="80" y="330" width="240" height="56" rx="8"/>
<text x="200" y="353" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">vite dev (HMR)</text>
<text x="200" y="370" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">React + Tailwind watch</text>

<!-- redis-dev -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="80" y="410" width="240" height="56" rx="8"/>
<text x="200" y="433" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">redis-server</text>
<text x="200" y="450" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">session &middot; cache</text>

<!-- sqlite -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="80" y="490" width="240" height="56" rx="8"/>
<text x="200" y="513" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">drishti.db (SQLite)</text>
<text x="200" y="530" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">single-file local store</text>

<!-- PROD cluster (bottom-right) -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="400" y="200" width="640" height="380" rx="10"/>
<text x="420" y="222" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">Production (Docker)</text>

<!-- API_P -->
<rect fill="none" stroke="#e94560" stroke-width="1.5" x="440" y="250" width="240" height="78" rx="8"/>
<text x="560" y="275" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">FastAPI</text>
<text x="560" y="292" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Gunicorn + Uvicorn</text>
<text x="560" y="308" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">workers &times; N (CPU-bound)</text>

<!-- Nginx -->
<rect fill="none" stroke="#e94560" stroke-width="1.5" x="740" y="250" width="260" height="78" rx="8"/>
<text x="870" y="275" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Nginx</text>
<text x="870" y="292" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">serves SPA &middot; gzip</text>
<text x="870" y="308" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">reverse-proxies /api &rarr; FastAPI</text>

<!-- Redis_P -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="440" y="350" width="240" height="60" rx="8"/>
<text x="560" y="375" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Redis</text>
<text x="560" y="392" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">session &middot; rate-limit &middot; cache</text>

<!-- Postgres -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="740" y="350" width="260" height="60" rx="8"/>
<text x="870" y="375" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">PostgreSQL</text>
<text x="870" y="392" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">primary + read replica</text>

<!-- APScheduler -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="440" y="430" width="240" height="60" rx="8"/>
<text x="560" y="455" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">APScheduler</text>
<text x="560" y="472" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">deep-scan cron &middot; report jobs</text>

<!-- RQ Workers -->
<rect fill="none" stroke="currentColor" stroke-width="1.5" x="740" y="430" width="260" height="60" rx="8"/>
<text x="870" y="455" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Workers (RQ)</text>
<text x="870" y="472" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">async scan + LLM tasks</text>

<!-- CI/CD arrows -->
<g fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="240" y1="110" x2="310" y2="110" marker-end="url(#arr)"/>
<line x1="470" y1="110" x2="540" y2="110" marker-end="url(#arr)"/>
<line x1="700" y1="110" x2="770" y2="110" marker-end="url(#arr)"/>
</g>
<text x="275" y="104" text-anchor="middle" fill="currentColor" font="11px ui-sans-serif, system-ui, sans-serif">push</text>
<text x="505" y="104" text-anchor="middle" fill="currentColor" font="11px ui-sans-serif, system-ui, sans-serif">pass</text>
<text x="735" y="104" text-anchor="middle" fill="currentColor" font="11px ui-sans-serif, system-ui, sans-serif">image</text>

<!-- Deploy fans -->
<g fill="none" stroke="#e94560" stroke-width="1.5">
<line x1="880" y1="140" x2="560" y2="250" marker-end="url(#arrRed)"/>
<line x1="880" y1="140" x2="870" y2="250" marker-end="url(#arrRed)"/>
</g>
<text x="700" y="200" fill="#e94560" font="11px ui-sans-serif, system-ui, sans-serif">replaces image</text>

<!-- DEV equivalence -->
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.6">
<line x1="320" y1="278" x2="440" y2="278" marker-end="url(#arr)"/>
</g>
<text x="380" y="266" text-anchor="middle" fill="currentColor" opacity="0.8" font="11px ui-sans-serif, system-ui, sans-serif">&equiv;</text>

<!-- PROD internal wiring -->
<g fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="560" y1="328" x2="560" y2="350" marker-end="url(#arr)"/>
<line x1="680" y1="380" x2="740" y2="380" marker-end="url(#arr)"/>
<line x1="560" y1="410" x2="560" y2="430" marker-end="url(#arr)"/>
<line x1="870" y1="410" x2="870" y2="430" marker-end="url(#arr)"/>
</g>
<text x="568" y="345" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">cache</text>
<text x="700" y="373" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">reads / writes</text>
<text x="568" y="425" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">triggers</text>
<text x="878" y="425" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">enqueues</text>

<!-- Legend -->
<text x="40" y="610" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Legend: solid = service &middot; <tspan fill="#e94560">&#9632;</tspan> ingress / prod primary &middot; <tspan fill="#f4d03f">&#9632;</tspan> CI gate &middot; dashed = dev&ndash;prod equivalences.</text>
</svg>
</figure>

---

## ✨ Features

### Feature Map

<figure>
<figcaption><strong>Feature Map</strong> &mdash; Drishti organises capabilities into six groups: Visualize the graph, Analyse findings and trust scores, Act with remediation and AI chat, Detect new assets and threats, Alert stakeholders, and Manage the multi-tenant environment.</figcaption>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 660" role="img" aria-label="Six feature groups (Visualize, Analyse, Act, Detect, Alert, Manage) linked as a horizontal flow with leaf features beneath each group.">
<defs>
<marker id="flowArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="currentColor"/></marker>
</defs>

<!-- Flow arrows between groups -->
<g fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6">
<line x1="250" y1="210" x2="300" y2="210" marker-end="url(#flowArr)"/>
<line x1="500" y1="210" x2="550" y2="210" marker-end="url(#flowArr)"/>
<line x1="750" y1="210" x2="800" y2="210" marker-end="url(#flowArr)"/>
<line x1="1000" y1="210" x2="1040" y2="210" marker-end="url(#flowArr)"/>
</g>

<!-- Group 1: Visualize -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="30" y="140" width="220" height="460" rx="8"/>
<text x="140" y="165" text-anchor="middle" fill="currentColor" font="700 14px ui-sans-serif, system-ui, sans-serif">Visualize</text>

<rect fill="none" stroke="#38c6f4" stroke-width="1.5" x="50" y="190" width="180" height="90" rx="6"/>
<text x="140" y="215" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Dashboard</text>
<text x="140" y="232" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">KPI cards, exposure,</text>
<text x="140" y="248" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">severity split, trends</text>

<rect fill="none" stroke="#38c6f4" stroke-width="1.5" x="50" y="300" width="180" height="90" rx="6"/>
<text x="140" y="325" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Attack Map</text>
<text x="140" y="342" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">ReactFlow force graph</text>
<text x="140" y="358" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">blast-radius colouring</text>

<rect fill="none" stroke="#38c6f4" stroke-width="1.5" x="50" y="410" width="180" height="80" rx="6"/>
<text x="140" y="435" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Live Watch</text>
<text x="140" y="452" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">real-time topology</text>
<text x="140" y="468" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">mDNS discovery</text>

<!-- Group 2: Analyse -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="280" y="140" width="220" height="460" rx="8"/>
<text x="390" y="165" text-anchor="middle" fill="currentColor" font="700 14px ui-sans-serif, system-ui, sans-serif">Analyse</text>

<rect fill="none" stroke="#e94560" stroke-width="1.5" x="300" y="190" width="180" height="90" rx="6"/>
<text x="390" y="215" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Breach Simulation</text>
<text x="390" y="232" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Yen's k-shortest paths</text>
<text x="390" y="248" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">step-by-step walkthrough</text>

<rect fill="none" stroke="#e94560" stroke-width="1.5" x="300" y="300" width="180" height="90" rx="6"/>
<text x="390" y="325" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Findings</text>
<text x="390" y="342" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">severity-ranked</text>
<text x="390" y="358" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">filterable &middot; searchable</text>

<rect fill="none" stroke="#e94560" stroke-width="1.5" x="300" y="410" width="180" height="80" rx="6"/>
<text x="390" y="435" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">URL Analyser</text>
<text x="390" y="452" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">reputation score</text>
<text x="390" y="468" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">WHOIS &middot; heuristic &middot; ML</text>

<!-- Group 3: Act -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="530" y="140" width="220" height="460" rx="8"/>
<text x="640" y="165" text-anchor="middle" fill="currentColor" font="700 14px ui-sans-serif, system-ui, sans-serif">Act</text>

<rect fill="none" stroke="#f4d03f" stroke-width="1.5" x="550" y="190" width="180" height="90" rx="6"/>
<text x="640" y="215" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Remediation Studio</text>
<text x="640" y="232" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">3-column layout</text>
<text x="640" y="248" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Ansible playbook gen</text>

<rect fill="none" stroke="#f4d03f" stroke-width="1.5" x="550" y="300" width="180" height="90" rx="6"/>
<text x="640" y="325" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">AI Assistant</text>
<text x="640" y="342" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">LLM-powered chat</text>
<text x="640" y="358" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">remediation advice</text>

<rect fill="none" stroke="#f4d03f" stroke-width="1.5" x="550" y="410" width="180" height="80" rx="6"/>
<text x="640" y="435" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Reports</text>
<text x="640" y="452" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">full org export</text>
<text x="640" y="468" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">NetConfig download</text>

<!-- Group 4: Detect -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="780" y="140" width="160" height="460" rx="8"/>
<text x="860" y="165" text-anchor="middle" fill="currentColor" font="700 14px ui-sans-serif, system-ui, sans-serif">Detect</text>

<rect fill="none" stroke="#6ee7b7" stroke-width="1.5" x="800" y="190" width="120" height="90" rx="6"/>
<text x="860" y="215" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Deep Scan</text>
<text x="860" y="232" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">nmap autonomous</text>
<text x="860" y="248" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">NVD CVE lookup</text>

<rect fill="none" stroke="#6ee7b7" stroke-width="1.5" x="800" y="300" width="120" height="90" rx="6"/>
<text x="860" y="325" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Auto Scan</text>
<text x="860" y="342" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">scheduled triggers</text>
<text x="860" y="358" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">APScheduler</text>

<rect fill="none" stroke="#6ee7b7" stroke-width="1.5" x="800" y="410" width="120" height="80" rx="6"/>
<text x="860" y="435" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Threat Intel</text>
<text x="860" y="452" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">live feed integration</text>
<text x="860" y="468" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">enrichment</text>

<!-- Group 5: Alert -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="960" y="140" width="120" height="460" rx="8"/>
<text x="1020" y="165" text-anchor="middle" fill="currentColor" font="700 14px ui-sans-serif, system-ui, sans-serif">Alert</text>

<rect fill="none" stroke="#a78bfa" stroke-width="1.5" x="975" y="190" width="90" height="90" rx="6"/>
<text x="1020" y="215" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Telegram</text>
<text x="1020" y="232" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">critical finding</text>
<text x="1020" y="248" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">push alerts</text>

<rect fill="none" stroke="#a78bfa" stroke-width="1.5" x="975" y="300" width="90" height="90" rx="6"/>
<text x="1020" y="325" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Chrome Guard</text>
<text x="1020" y="342" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">URL blocking</text>
<text x="1020" y="358" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">warning page</text>

<!-- Group 6: Manage (bottom band) -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="30" y="510" width="1050" height="90" rx="8"/>
<text x="80" y="540" fill="currentColor" font="700 14px ui-sans-serif, system-ui, sans-serif">Manage</text>

<rect fill="none" stroke="#fb923c" stroke-width="1.5" x="80" y="550" width="420" height="38" rx="6"/>
<text x="290" y="573" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Auth &middot; JWT &middot; org mgmt &middot; multi-tenant</text>

<rect fill="none" stroke="#fb923c" stroke-width="1.5" x="530" y="550" width="420" height="38" rx="6"/>
<text x="740" y="573" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Settings &middot; org config &middot; preferences</text>

</svg>
</figure>

### Backend Architecture: Data Flow in Detail

<figure>
<figcaption><strong>Backend Data Flow in Detail</strong> &mdash; an incoming request enters through CORS / rate-limit / JWT middleware, traverses 16 REST routers into a service method, which fans to the NetworkX graph engine, external callers, and the SQLAlchemy ORM; the response serialises through Pydantic and returns, while an optional WebSocket streams live telemetry.</figcaption>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 760" role="img" aria-label="Request-to-response flow through middleware, routers, services, graph engine, external callers, database layer, and optional WebSocket.">
<defs>
<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="currentColor"/></marker>
<marker id="arrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#e94560"/></marker>
<marker id="arrGold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#f4d03f"/></marker>
<marker id="arrBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#38c6f4"/></marker>
</defs>

<!-- Column 1: Client + Middleware -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="30" y="40" width="220" height="680" rx="8"/>
<text x="50" y="62" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">Incoming Request</text>

<rect fill="none" stroke="currentColor" stroke-width="1.5" x="50" y="80" width="180" height="90" rx="6"/>
<text x="140" y="110" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Client</text>
<text x="140" y="127" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Web &middot; Agent &middot; Extension</text>
<text x="140" y="143" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">HTTP / WebSocket</text>

<rect fill="none" stroke="currentColor" stroke-width="1.5" x="50" y="200" width="180" height="110" rx="6"/>
<text x="140" y="228" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">FastAPI Middleware</text>
<text x="140" y="245" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">CORS &middot; Rate Limit &middot; Auth</text>
<text x="140" y="261" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">verify JWT</text>
<text x="140" y="277" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">org membership check</text>

<!-- Client -> Middleware -->
<line x1="140" y1="170" x2="140" y2="200" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
<text x="150" y="188" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">HTTP req</text>

<!-- Column 2: Router Layer -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="280" y="40" width="180" height="680" rx="8"/>
<text x="300" y="62" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">Router Layer</text>

<rect fill="none" stroke="currentColor" stroke-width="1.5" x="300" y="200" width="140" height="80" rx="6"/>
<text x="370" y="228" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">16 REST Routers</text>
<text x="370" y="245" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">url &rarr; service method</text>
<text x="370" y="261" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">request body (Pydantic)</text>

<!-- Middleware -> Router -->
<line x1="140" y1="310" x2="370" y2="240" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
<text x="220" y="268" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">route match</text>

<!-- Column 3: Service Execution -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="500" y="40" width="260" height="680" rx="8"/>
<text x="520" y="62" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">Service Execution</text>

<rect fill="none" stroke="#e94560" stroke-width="1.5" x="520" y="130" width="220" height="80" rx="6"/>
<text x="630" y="158" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Service Method</text>
<text x="630" y="175" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">e.g. get_attack_paths()</text>
<text x="630" y="191" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">orchestrator</text>

<rect fill="none" stroke="#f4d03f" stroke-width="1.5" x="520" y="240" width="220" height="90" rx="6"/>
<text x="630" y="268" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Graph Engine</text>
<text x="630" y="285" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">NetworkX + Yen's k-Shortest</text>
<text x="630" y="301" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">min-cut &middot; blast-radius</text>
<text x="630" y="317" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">DiGraph reconstruction</text>

<rect fill="none" stroke="currentColor" stroke-width="1.5" x="520" y="360" width="220" height="90" rx="6"/>
<text x="630" y="388" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">External Calls</text>
<text x="630" y="405" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">NVD &middot; Telegram &middot; LLM</text>
<text x="630" y="421" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">async HTTP + WebSocket</text>
<text x="630" y="437" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">rate-limited &middot; retry w/ backoff</text>

<!-- Router -> Service -->
<line x1="370" y1="240" x2="630" y2="170" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
<text x="480" y="198" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">dispatch</text>

<!-- Service -> Graph Engine -->
<line x1="630" y1="210" x2="630" y2="240" stroke="#f4d03f" stroke-width="1.5" marker-end="url(#arrGold)"/>
<text x="640" y="228" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">invoke graph</text>

<!-- Service -> External Calls -->
<line x1="630" y1="245" x2="630" y2="360" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
<text x="640" y="308" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">async outbound</text>

<!-- Column 4: DB Layer + Response -->
<rect fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.55" x="790" y="40" width="260" height="680" rx="8"/>
<text x="810" y="62" fill="currentColor" font="700 13px ui-sans-serif, system-ui, sans-serif">Database Layer &middot; Response</text>

<rect fill="none" stroke="#38c6f4" stroke-width="1.5" x="810" y="130" width="220" height="70" rx="6"/>
<text x="920" y="155" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Pydantic Schema</text>
<text x="920" y="172" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">DTO validation in / out</text>

<rect fill="none" stroke="#38c6f4" stroke-width="1.5" x="810" y="230" width="220" height="80" rx="6"/>
<text x="920" y="258" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">SQLAlchemy ORM</text>
<text x="920" y="275" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">10 models &middot; 21 tables</text>
<text x="920" y="291" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">session &middot; commit &middot; flush</text>

<rect fill="none" stroke="#38c6f4" stroke-width="1.5" x="810" y="340" width="220" height="70" rx="6"/>
<text x="920" y="365" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">Alembic Migrations</text>
<text x="920" y="382" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">schema versioning</text>

<!-- JSON Response -->
<rect fill="none" stroke="#e94560" stroke-width="1.5" x="810" y="470" width="220" height="110" rx="6"/>
<text x="920" y="498" text-anchor="middle" fill="currentColor" font="600 12px ui-sans-serif, system-ui, sans-serif">JSON Response</text>
<text x="920" y="515" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Pydantic serialised</text>
<text x="920" y="531" text-anchor="middle" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">content-type: application/json</text>

<!-- Service -> DB (forward) -->
<line x1="630" y1="280" x2="920" y2="165" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
<text x="770" y="218" fill="currentColor" font="10px ui-sans-serif, system-ui, sans-serif">query / persist</text>

<!-- DB -> Service (return, dashed blue) -->
<line x1="920" y1="165" x2="630" y2="245" stroke="#38c6f4" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#arrBlue)"/>
<text x="770" y="218" fill="#38c6f4" font="10px ui-sans-serif, system-ui, sans-serif">return rows</text>

<!-- Service -> Response -->
<line x1="630" y1="245" x2="920" y2="525" stroke="#e94560" stroke-width="1.5" marker-end="url(#arrRed)"/>
<text x="780" y="385" fill="#e94560" font="10px ui-sans-serif, system-ui, sans-serif">Pydantic response</text>

<!-- Optional WebSocket (dashed gold) -->
<line x1="630" y1="375" x2="1050" y2="525" stroke="#f4d03f" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#arrGold)"/>
<text x="850" y="445" fill="#f4d03f" font="10px ui-sans-serif, system-ui, sans-serif">optional WS stream</text>

<!-- Response -> Client (return path) -->
<line x1="920" y1="580" x2="140" y2="455" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
<text x="500" y="500" fill="currentColor" font="11px ui-sans-serif, system-ui, sans-serif">HTTP 200 JSON (or WS frame)</text>

<!-- Legend -->
<text x="30" y="710" fill="currentColor" opacity="0.7" font="11px ui-sans-serif, system-ui, sans-serif">Legend: solid = request path &middot; <tspan fill="#e94560">&#9632;</tspan> service (orchestrator) &middot; <tspan fill="#f4d03f">&#9632;</tspan> graph / optional path &middot; <tspan fill="#38c6f4">&#9632;</tspan> DB layer &middot; dashed = return flow.</text>
</svg>
</figure>

---

## 🚀 Quick Start

### Prerequisites

- **Python 3.11+** with `uv` or `pip`
- **Node.js 18+** with `npm`
- **Redis** (optional, for caching — falls back to memory)

### Backend

```bash
# 1. Clone and enter
git clone https://github.com/<org>/drishti.git && cd drishti

# 2. Start the server (auto-seeds demo org on first boot)
cd server
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env # adjust as needed
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Server running at **http://localhost:8000**

### Web Frontend

```bash
cd web
npm install
npm run dev
```

Web UI at **http://localhost:5173**

### Edge Agent

```bash
# Device discovery + live watch
python agent/drishti_watch.py --mode devices \
 --discover-wifi --server http://localhost:8000 \
 --token agent-demo-token

# One-shot fixture ingest (demo)
python agent/drishti_agent.py --once \
 --fixture server/app/seed/fixtures/db-prod-01.json \
 --server http://localhost:8000 \
 --token agent-demo-token
```

### Chrome Extension

1. `chrome://extensions` → toggle **Developer mode**
2. **Load unpacked** → select `extension/` folder
3. Open options → configure server URL → log in

**Demo credentials:** `analyst@acme-retail.dev` / `drishti-demo`

---

## 🛠️ Full Tech Stack

### Backend — Server

| Layer | Technology |
|---|---|
| **Framework** | FastAPI 0.115 |
| **ORM** | SQLAlchemy 2.0 + Alembic |
| **Auth** | python-jose (JWT 15m/7d) + bcrypt |
| **Graph Engine** | NetworkX 3.4 |
| **ML/Stats** | scikit-learn, numpy, scipy |
| **Scheduling** | APScheduler (deep scan) |
| **Monitoring** | prometheus-client, psutil |
| **Parsing** | beautifulsoup4, lxml, bleach |
| **CVE Data** | nvdlib (NVD API) |
| **Feeds** | feedparser, dnspython |

### Frontend — Web

| Layer | Technology |
|---|---|
| **Framework** | React 18.3 + TypeScript |
| **Build** | Vite 5 + Code Splitting |
| **Styling** | Tailwind CSS 3.4 |
| **State** | Zustand 4.5 (client) + TanStack Query 5.51 (server) |
| **Graph** | ReactFlow 11.11 (attack map) |
| **Charts** | Recharts 2.12 |
| **Animation** | Framer Motion 12.42 |
| **Icons** | Lucide React |
| **Testing** | Vitest + Testing Library |

### Edge — Agent + Extension

| Component | Stack |
|---|---|
| **Edge Agent** | Python stdlib-only (zero external deps) |
| **Chrome Extension** | Manifest V3, service worker, chrome.storage |

---

## 📁 Repository Map

```
drishti/
├── 📄 README.md ← you are here
├── ⚙️ .env.example # Environment template
├── 📦 package.json # Root (legacy web frontend)
│
├── 🖥️ server/ # FastAPI Backend
│ ├── 🐍 run.py # uvicorn entrypoint
│ ├── 📋 requirements.txt # Python deps
│ ├── 📋 pyproject.toml # Build config (hatchling)
│ ├── 🗄️ drishti.db # SQLite (dev)
│ │
│ └── 📁 app/
│ ├── 🚀 main.py # App assembly · lifespan · middleware
│ ├── ⚙️ config.py # Env-driven settings (pydantic-settings)
│ ├── 🗄️ db.py # SQLAlchemy engine + session factory
│ ├── 🔧 db_init.py # Schema column reconciliation
│ │
│ ├── 📁 api/ # 16 REST Routers
│ │ ├── health.py # Health check
│ │ ├── auth.py # JWT login / refresh / me
│ │ ├── org.py # Organization CRUD
│ │ ├── ingest.py # Agent data ingestion
│ │ ├── assets.py # Asset management
│ │ ├── findings.py # Vulnerability findings
│ │ ├── graph.py # Network graph data
│ │ ├── paths.py # Attack path computation
│ │ ├── ai.py # LLM chat + analysis
│ │ ├── dashboard.py # Exposure metrics
│ │ ├── report.py # Full org report
│ │ ├── live.py # Real-time telemetry
│ │ ├── netconfig.py # Network config export
│ │ ├── urltrust.py # URL reputation
│ │ ├── scan.py # Deep scan triggers
│ │ └── v1/ # v1 API namespace (14 routers)
│ │
│ ├── 📁 models/ # 10 SQLAlchemy ORM Models
│ │ ├── org.py # Organization + membership
│ │ ├── asset.py # Network assets
│ │ ├── vuln.py # Vulnerabilities
│ │ ├── finding.py # Risk findings
│ │ ├── path.py # Attack paths
│ │ ├── scan.py # Scan sessions
│ │ ├── remediation.py # Remediation actions
│ │ ├── live.py # Live device data
│ │ ├── netconfig.py # Network config
│ │ └── urltrust.py # URL trust entries
│ │
│ ├── 📁 schemas/ # Pydantic DTOs (12 schemas)
│ ├── 📁 services/ # 14 Business-Logic Modules
│ │ ├── risk_engine.py # NetworkX graph engine
│ │ ├── attack_paths.py # Yen's k-shortest paths
│ │ ├── impact.py # $ pricing model
│ │ ├── recompute.py # Live exposure delta
│ │ ├── ingest.py # Agent payload processing
│ │ ├── urltrust/ # URL scoring (heuristic + ML)
│ │ │ ├── analyzer.py
│ │ │ ├── checks.py
│ │ │ ├── scoring.py
│ │ │ ├── providers.py
│ │ │ ├── network.py
│ │ │ └── summary.py
│ │ ├── deepscan/ # Autonomous nmap scanner
│ │ │ ├── scanner.py
│ │ │ ├── parser.py
│ │ │ ├── cve_lookup.py
│ │ │ └── integration.py
│ │ ├── netconfig/ # Network config generation
│ │ │ ├── detectors.py
│ │ │ ├── facts.py
│ │ │ └── service.py
│ │ ├── live.py # Live watch orchestration
│ │ ├── live_threats.py # Threat feed integration
│ │ ├── autoscan.py # Scheduled deep-scan triggers
│ │ ├── hardening.py # Ansible playbook generation
│ │ ├── telegram_alerts.py # Telegram push notifications
│ │ └── ai/ # LLM integration
│ │ ├── client.py
│ │ ├── service.py
│ │ ├── prompts.py
│ │ └── ai_remediate.py
│ │
│ ├── 📁 core/ # Core Infrastructure
│ │ ├── security.py # JWT + bcrypt helpers
│ │ ├── deps.py # Auth/rate-limit dependencies
│ │ └── errors.py # Error envelope + handlers
│ │
│ ├── 📁 seed/ # Demo Data
│ │ ├── acme.py # Acme Retail demo network
│ │ └── fixtures/ # JSON scan fixtures
│ │
│ └── 📁 scripts/ # Maintenance utilities
│
├── 🌐 web/ # React SPA (Vite + TypeScript)
│ ├── src/
│ │ ├── App.tsx # Root router + providers
│ │ ├── 📁 features/ # 12 Feature Modules
│ │ │ ├── landing/ # Marketing hero page
│ │ │ ├── auth/ # Login + Signup
│ │ │ ├── dashboard/ # Exposure overview + KPIs
│ │ │ ├── graph/ # 🕸️ Attack Map (ReactFlow)
│ │ │ ├── paths/ # 🔍 Breach Simulation
│ │ │ ├── findings/ # 🚨 Severity-ranked table
│ │ │ ├── remediation/ # 🛠️ 3-Column Ansible Studio
│ │ │ ├── live/ # 📡 Force-directed live map
│ │ │ ├── report/ # 📋 Reports + NetConfig
│ │ │ ├── settings/ # ⚙️ Org settings
│ │ │ └── urltrust/ # 🌐 URL Analyzer UI
│ │ ├── 📁 api/ # TypeScript API clients
│ │ ├── 📁 store/ # Zustand state stores
│ │ ├── 📁 components/ # Shared UI components
│ │ ├── 📁 lib/ # Utilities + helpers
│ │ └── 📁 styles/ # Tailwind + global CSS
│ │
│ ├── package.json
│ ├── vite.config.ts
│ └── Dockerfile
│
├── 👁️ agent/ # Edge Agent (stdlib-only Python)
│ ├── drishti_watch.py # Live watch daemon
│ │ # (DNS/history/conn/devices modes)
│ └── drishti_agent.py # Snapshot ingester
│ # (Fixture replay + POST to /api/ingest)
│
├── 🧩 extension/ # Chrome Web Guard (MV3)
│ ├── manifest.json # MV3 manifest (minimal permissions)
│ ├── background.js # Service worker (nav gate + cache)
│ ├── options.html / .js # Server URL + login UI
│ ├── warning.html / .js / .css # Block page (redirect target)
│ └── README.md # Extension docs + demo script
│
└── 📚 Drishti Docs/ # Full Documentation Suite
 ├── PRD.md # Product Requirements
 ├── TRD.md # Technical Requirements + Formulas
 ├── ARCHITECTURE.md # C4 Diagrams + Design Decisions
 ├── APP_FLOW.md # Sequence Diagrams (All Journeys)
 ├── DATA_MODEL.md # ER Diagram + 21-Table Dictionary
 ├── API_REFERENCE.md # Every Endpoint Documented
 ├── SECURITY_MODEL.md # Defensive-Only Stance + Auth
 └── UIUX.md # Design System Specification
```

---

## 🧪 Testing

```bash
# ── Backend (232+ tests) ──
cd server
source .venv/bin/activate
pytest --tb=short -v

# ── Frontend ──
cd web
npm test

# ── Live Watch ──
python agent/drishti_watch.py --once \
 --fixture server/app/seed/fixtures/db-prod-01.json \
 --server http://localhost:8000 \
 --token agent-demo-token
```

| Test Suite | Coverage |
|---|---|
| `test_scoring.py` | Risk scoring + pricing model |
| `test_paths.py` | Attack path enumeration (Yen's) |
| `test_blast_radius.py` | Blast radius computation |
| `test_impact.py` | Dollar impact calculations |
| `test_recompute.py` | Exposure recompute pipeline |
| `test_deepscan.py` | nmap scan integration |
| `test_autoscan.py` | Scheduled scan triggers |
| `test_live.py` | Live telemetry API |
| `test_live_devices.py` | Device discovery |
| `test_agent_discovery.py` | Agent topology discovery |
| `test_agent.py` | Agent ingestion |
| `test_ingest.py` | Payload processing |
| `test_urltrust.py` | URL trust scoring |
| `test_urltrust_network.py` | URL network analysis |
| `test_auth_security.py` | JWT + bcrypt + rate limit |
| `test_accounts.py` | User + org management |
| `test_assets.py` | Asset CRUD |
| `test_contracts.py` | API contract tests |
| `test_report.py` | Report generation |
| `test_netconfig.py` | Network config export |
| `test_ai.py` | LLM integration |
| `test_config.py` | Config validation |
| `test_deps.py` | Dependency injection |
| `test_db_init.py` | Database migration |
| `test_main.py` | App startup |
| `test_live_threats.py` | Threat feed integration |
| `test_read_service.py` | Read service layer |

---

## 📊 Demo Network — Acme Retail

| Asset | Type | CVSS | Dollar Value | Status |
|---|---|---|---|---|
| `web.acme-retail.dev` | DMZ Web Server | 7.5 | **$45,000** | 🟢 Online |
| `api.acme-retail.dev` | App Server | 9.8 | **$180,000** | 🟢 Online |
| `db.acme-retail.dev` | Database (Crown Jewel) | 9.1 | **$500,000** | 🟢 Online |
| `mail.acme-retail.dev` | Mail Server | 6.1 | **$15,000** | 🟡 Degraded |
| `vpn.acme-retail.dev` | VPN Gateway | 7.8 | **$90,000** | 🟢 Online |
| `monitor.acme-retail.dev` | Monitoring | 4.3 | **$8,000** | 🟢 Online |
| **Total Exposure** | | | **$902,900** | |

Login: `analyst@acme-retail.dev` / `drishti-demo`

---

## 📚 Documentation

| Document | Description |
|---|---|
| [PRD.md](Drishti%20Docs/PRD.md) | Product Requirements — problem, personas, goals |
| [TRD.md](Drishti%20Docs/TRD.md) | Technical Requirements — stack, formulas, service specs |
| [ARCHITECTURE.md](Drishti%20Docs/ARCHITECTURE.md) | C4 diagrams, design decisions, repo map |
| [APP_FLOW.md](Drishti%20Docs/APP_FLOW.md) | Sequence diagrams for all user journeys |
| [DATA_MODEL.md](Drishti%20Docs/DATA_MODEL.md) | ER diagram, 21-table dictionary |
| [API_REFERENCE.md](Drishti%20Docs/API_REFERENCE.md) | Every endpoint (method, auth, request/response) |
| [SECURITY_MODEL.md](Drishti%20Docs/SECURITY_MODEL.md) | Defensive-only stance, consent gating, auth internals |
| [UIUX.md](Drishti%20Docs/UIUX.md) | Design system specification |

---

## 🤝 Contributing

1. Fork → `git checkout -b feat/amazing-feature`
2. Commit → `git commit -m 'feat: add amazing feature'`
3. Push → `git push origin feat/amazing-feature`
4. Open PR — all 232+ backend tests + frontend Vitest must pass

---

<div align="center">

**Drishti** &nbsp;👁️&nbsp; See the invisible. Price the risk. Fix it first.

*Defensive only. Maps, prices, and remediates. Never attacks.*

</div>
# DRISHTI
