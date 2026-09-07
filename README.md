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
- [Tech Stack](#-full-tech-stack)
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

<p align="center">
  <img src="docs/svgs/diagram-01.svg" alt="C1 System Context" width="100%" />
</p>
<p align="center"><em><strong>Figure 1.</strong> C1 System Context — the Security Analyst and external services (NVD, Telegram, DNS, nmap) interact with the Drishti platform through the Web UI, Backend API, Edge Agent, and Chrome Extension.</em></p>

### C2 — Container Diagram

<p align="center">
  <img src="docs/svgs/diagram-02.svg" alt="C2 Container Diagram" width="100%" />
</p>
<p align="center"><em><strong>Figure 2.</strong> C2 Container Diagram — four-tier architecture: client (Web SPA + Chrome Extension) connects over HTTPS to FastAPI routers, which delegate through the service and model layers to PostgreSQL/Redis and call out to NVD, Telegram, and the LLM provider.</em></p>

### C3 — Backend Service Layer

<p align="center">
  <img src="docs/svgs/diagram-03.svg" alt="C3 Backend Service Layer" width="100%" />
</p>
<p align="center"><em><strong>Figure 3.</strong> C3 Backend Service Layer — 16 API routers at the top dispatch to 14 service modules (risk engine, attack paths, impact scoring, AI, deepscan, etc.), which read and write through 10 SQLAlchemy ORM models.</em></p>

---

## 🔄 Data Flow

### End-to-End: From Discovery to Remediation

<p align="center">
  <img src="docs/svgs/diagram-04.svg" alt="End-to-End Data Flow" width="100%" />
</p>
<p align="center"><em><strong>Figure 4.</strong> End-to-End Data Flow — five phases: DISCOVERY (agent, nmap, extension) feeds INGESTION (REST POST, validate, persist) which feeds ANALYSIS (graph build → Yen's shortest paths → price → aggregate). Events trigger live recompute; seven output surfaces surface dollar-at-risk to the analyst.</em></p>

### Request Lifecycle: Auth → Data → Response

<p align="center">
  <img src="docs/svgs/diagram-05.svg" alt="Request Lifecycle" width="100%" />
</p>
<p align="center"><em><strong>Figure 5.</strong> Request Lifecycle — the analyst logs in via the Web UI; the API Gateway validates credentials and issues a JWT. Subsequent dashboard requests carry the token through Service Layer, which queries PostgreSQL for assets and findings, then calls the Graph Engine (NetworkX DiGraph + Yen's k-shortest) to compute attack paths and dollar prices before returning aggregated metrics.</em></p>

---

## ⚙️ Backend Deep Dive

### Backend Service Topology

<p align="center">
  <img src="docs/svgs/diagram-06.svg" alt="Backend Service Topology" width="100%" />
</p>
<p align="center"><em><strong>Figure 6.</strong> Backend Service Topology — every API request passes through the Security layer (JWT auth, rate limiting, error handling) before reaching one of 16 Business Logic services; those services optionally generate Demo Data seed files for onboarding.</em></p>

---

## 🕸️ Attack Graph Engine

The core of Drishti. Every asset becomes a node, every reachability relationship becomes a directed edge, and graph algorithms find what matters.

<p align="center">
  <img src="docs/svgs/diagram-07.svg" alt="Attack Graph Engine" width="100%" />
</p>
<p align="center"><em><strong>Figure 7.</strong> Attack Graph Engine — seven assets become nodes in a NetworkX directed graph with priced edges; Yen's algorithm enumerates all Internet-to-crown-jewel paths, min-cut finds the cheapest defense link, and blast-radius analysis quantifies per-node downstream impact.</em></p>

### Attack Path Enumeration

<p align="center">
  <img src="docs/svgs/diagram-08.svg" alt="Attack Path Enumeration" width="100%" />
</p>
<p align="center"><em><strong>Figure 8.</strong> Attack Path Enumeration — Yen's algorithm finds three distinct Internet-to-crown-jewel paths. Path 1 (Internet→DMZ→App→DB, K) is the highest-risk and gets the hardest priority; blocking the App→DB edge alone eliminates Paths 1 and 2.</em></p>

---

## 📊 Risk Scoring Model

<p align="center">
  <img src="docs/svgs/diagram-09.svg" alt="Risk Scoring Model" width="100%" />
</p>
<p align="center"><em><strong>Figure 9.</strong> Risk Scoring Model — four inputs (CVSS, Criticality, Exposure, Blast Radius) are weighted at 40/30/20/10 and fed into the Node Price formula; Path Cost sums hop prices plus blast-radius amplification; outputs are a 0–10 Node Score, Dollar Price (zsh–M+), and Severity band (Critical/High/Med/Low).</em></p>

---

## 🔄 Recompute & Exposure Tracking

<p align="center">
  <img src="docs/svgs/diagram-10.svg" alt="Recompute and Exposure Tracking" width="100%" />
</p>
<p align="center"><em><strong>Figure 10.</strong> Recompute & Exposure Tracking — five graph-mutating events fan in to a seven-step pipeline that re-prices every INTERNET → crown-jewel path and re-emits dashboard metrics.</em></p>

---

## 🔐 Authentication & Security

<p align="center">
  <img src="docs/svgs/diagram-11.svg" alt="Authentication and Security" width="100%" />
</p>
<p align="center"><em><strong>Figure 11.</strong> Authentication & Security — credentials enter the Web UI, the API verifies a bcrypt-12 hash against the database row, mints a short-lived JWT paired with a refresh token, and every subsequent request re-presents that JWT as a Bearer header.</em></p>

---

## 🚀 Deployment Architecture

<p align="center">
  <img src="docs/svgs/diagram-12.svg" alt="Deployment Architecture" width="100%" />
</p>
<p align="center"><em><strong>Figure 12.</strong> Deployment Architecture — GitHub Actions runs tests then publishes a Docker image; the same image is consumed by the local dev stack (uvicorn + vite) and by production (Gunicorn/Uvicorn behind Nginx, with PostgreSQL, Redis, and APScheduler).</em></p>

---

## ✨ Features

### Feature Map

<p align="center">
  <img src="docs/svgs/diagram-13.svg" alt="Feature Map" width="100%" />
</p>
<p align="center"><em><strong>Figure 13.</strong> Feature Map — Drishti organises capabilities into six groups: Visualize the graph, Analyse findings and trust scores, Act with remediation and AI chat, Detect new assets and threats, Alert stakeholders, and Manage the multi-tenant environment.</em></p>

### Backend Architecture: Data Flow in Detail

<p align="center">
  <img src="docs/svgs/diagram-14.svg" alt="Backend Data Flow in Detail" width="100%" />
</p>
<p align="center"><em><strong>Figure 14.</strong> Backend Data Flow in Detail — an incoming request enters through CORS / rate-limit / JWT middleware, traverses 16 REST routers into a service method, which fans to the NetworkX graph engine, external callers, and the SQLAlchemy ORM; the response serialises through Pydantic and returns, while an optional WebSocket streams live telemetry.</em></p>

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
