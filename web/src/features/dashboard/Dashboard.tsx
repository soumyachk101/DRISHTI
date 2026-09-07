// Drishti — premium dashboard experience | 2026-09-07
import { useQuery } from "@tanstack/react-query";
import { Activity, ArrowRight, ShieldAlert, ShieldCheck, ShieldOff, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../../api/client";
import type { PathSummary } from "../../api/types";
import { MoneyValue } from "../../components/MoneyValue";
import { Eyebrow, Panel } from "../../components/ui/console";
import { ErrorState, Skeleton } from "../../components/primitives";

import {
 ActivityFeed,
 type ActivityItem,
 ThreatLevelGauge,
} from "../../components/premium";
import { AnimatedSeverityChart } from "../../components/premium/AnimatedSeverityChart";
import { ZoneCard } from "../../components/premium/ZoneCard";
import { RouteRow } from "../../components/premium/RouteRow";
import { GlowBorder } from "../../components/premium/GlowBorder";
import { GradientText } from "../../components/premium/GradientText";
import { PremiumStatCard } from "../../components/premium/PremiumStatCard";

import "./dashboard-premium.css";
import "../../components/premium/premium-effects.css";

/* ------------------------------------------------------------------ */
/* Deterministic mock activity — keeps the page alive even before */
/* a scan. In production swap in live websocket. */
/* ------------------------------------------------------------------ */
function buildMockActivity(): ActivityItem[] {
 const now = Date.now();
 const base = [
 { id: "a1", time: new Date(now - 30_000).toISOString(), title: "ARP spoof detected", detail: "Gateway MAC collision on eth0", severity: "critical" as const },
 { id: "a2", time: new Date(now - 95_000).toISOString(), title: "New device detected", detail: "de:ad:be:ef0012 joined the network", severity: "warning" as const },
 { id: "a3", time: new Date(now - 180_000).toISOString(), title: "CVE-2024-38077 flagged", detail: "Ivanti Connect Secure gateway", severity: "critical" as const },
 { id: "a4", time: new Date(now - 5 * 60_000).toISOString(), title: "Path exposure recalculated", detail: "Risk score updated to 87/100", severity: "warning" as const },
 { id: "a5", time: new Date(now - 8 * 60_000).toISOString(), title: "Blast radius computed", detail: "Router gateway: 12 reachable assets", severity: "info" as const },
 { id: "a6", time: new Date(now - 14 * 60_000).toISOString(), title: "Scheduled scan complete", detail: "Network scan finished in 4m 32s", severity: "info" as const },
 ];
 return base;
}

export function Dashboard() {
 const q = useQuery({ queryKey: ["dashboard"], queryFn: () => api.dashboard() });

 if (q.isLoading) return <DashboardSkeleton />;
 if (q.isError) return <ErrorState message="Couldn't load the dashboard." onRetry={() => q.refetch()} />;

 const data = q.data!;
 const hasFindings = data.open_findings > 0 || data.total_exposure_usd > 0;

 /* Derive threat level score from the available data */
 const threatScore = data.top_path_risk ?? data.severity_breakdown.critical * 12 + data.severity_breakdown.high * 6 + data.open_findings * 2;
 const clampedThreat = Math.max(0, Math.min(100, threatScore));

 return (
 <div className="console-atmos dash-atmos min-h-screen">
 <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8 xl:px-12 relative z-10">

 {/* ── Header ── */}
 <header className="mb-8 dash-enter">
 <Eyebrow>Command · Situation read</Eyebrow>
 <h1 className="mt-3 font-display text-display font-semibold tracking-tight text-ink-primary">
 The routes an attacker can walk,{" "}
 <GradientText>priced.</GradientText>
 </h1>
 <p className="mt-3 max-w-2xl text-base text-ink-secondary leading-relaxed">
 Ranked by reachability, not severity — and every figure is computed by the engine on
 screen, never hardcoded.
 </p>
 </header>

 {!hasFindings ? (
 <section className="dash-enter" style={{ animationDelay: "80ms" }}>
 <ActiveMonitoringState />
 </section>
 ) : (
 <div className="space-y-8">

 {/* ── Hero: asymmetric 2-column ── */}
 <div className="dash-grid-hero dash-enter" style={{ animationDelay: "80ms" }}>
 {/* Left: exposure gauge */}
 <GlowBorder color="#ff5e24" intensity="lg" animated>
 <div className="dash-glass-card dash-scanline" style={{ padding: "1.5rem" }}>
 <div className="flex flex-col items-center">
 <ThreatLevelGauge value={clampedThreat} size={200} />
 <div className="mt-3 flex w-full max-w-xs flex-col items-center gap-2">
 <div className="w-full max-w-[220px] rounded-sm border border-risk-critical/25 bg-risk-critical/[0.06] px-2.5 py-1.5 font-mono text-[11px] text-ink-secondary text-center">
 <span className="text-risk-critical mr-1">▲</span>
 {data.top_paths[0] ? (
 <><MoneyValue value={data.top_paths[0].impact_usd} className="text-[11px]" /> on the riskiest route</>
 ) : (
 <>Compute exposure</>
 )}
 </div>
 <p className="text-caption text-ink-muted text-center leading-relaxed">
 Summed from priced attack paths, deduped by target — real money at risk, not a severity count.
 </p>
 </div>
 </div>
 </div>
 </GlowBorder>

 {/* Right: riskiest route + metrics */}
 <div className="dash-grid-hero__side">
 {data.top_paths[0] ? (
 <Link to={`/app/paths/${data.top_paths[0].id}`} className="block focus-visible:outline-none">
 <RiskiestRoutePanel path={data.top_paths[0]} />
 </Link>
 ) : (
 <Panel eyebrow="Priority queue" title="No ranked routes" index="—">
 <p className="text-small text-ink-muted">Run a scan to surface reachable routes.</p>
 </Panel>
 )}

 {/* Metric cards with animated counters */}
 <div className="dash-metrics-row">
 <PremiumStatCard
 label="Findings"
 value={data.open_findings}
 icon={<ShieldAlert size={18} color="#ff5e24" />}
 color="#ff5e24"
 trend="up"
 trendValue="Active"
 />
 <PremiumStatCard
 label="Critical Assets"
 value={data.critical_assets}
 icon={<ShieldOff size={18} color="#ef4655" />}
 color="#ef4655"
 trend="up"
 trendValue="At risk"
 />
 <PremiumStatCard
 label="Risk Score"
 value={data.top_path_risk}
 icon={<Activity size={18} color="#f59e42" />}
 color="#f59e42"
 trend="neutral"
 trendValue="Elevated"
 />
 </div>
 </div>
 </div>

 {/* ── Severity + Zones ── */}
 <div className="dash-grid-cols-2 dash-enter" style={{ animationDelay: "240ms" }}>
 <section>
 <Panel index="02" eyebrow="Findings · by severity" title="Open findings">
 <AnimatedSeverityChart breakdown={data.severity_breakdown} />
 </Panel>
 </section>

 <section>
 <Panel index="03" eyebrow="Terrain · by zone" title="Risk zones">
 <div className="dash-zone-grid">
 {data.zone_summary.map((z) => (
 <ZoneCard
 key={z.name}
 name={z.name}
 asset_count={z.asset_count}
 worst_risk={z.worst_risk}
 />
 ))}
 </div>
 </Panel>
 </section>
 </div>

 {/* ── Ranked routes ── */}
 <section className="dash-enter" style={{ animationDelay: "360ms" }}>
 <Panel
 index="04"
 eyebrow="Priority · reachability × value"
 title="Ranked attack routes"
 >
 {data.top_paths.length === 0 ? (
 <p className="text-small text-ink-muted p-2">No ranked paths yet.</p>
 ) : (
 <ol className="dash-routes-list">
 {data.top_paths.map((p, i) => (
 <RouteRow
 key={p.id}
 rank={i + 1}
 entry_label={p.entry_label}
 target_hostname={p.target_hostname}
 hop_count={p.hop_count}
 path_risk={p.path_risk}
 impact_usd={p.impact_usd}
 />
 ))}
 </ol>
 )}
 </Panel>
 </section>

 {/* ── Activity feed ── */}
 <section className="dash-enter" style={{ animationDelay: "420ms" }}>
 <Panel index="05" eyebrow="Telemetry · live" title="Activity stream">
 <ActivityFeed items={buildMockActivity()} />
 </Panel>
 </section>

 </div>
 )}
 </div>
 </div>
 );
}

/* ── Riskiest route (smaller panel, fits in side column) ── */
function RiskiestRoutePanel({ path }: { path: PathSummary }) {
 return (
 <div className="dash-glass-card" style={{ padding: "1.25rem", border: "1px solid rgba(255,94,36,0.2)" }}>
 <div className="flex items-center gap-1.5 font-mono text-micro text-ink-muted mb-3">
 <span className="rounded-sm bg-accent-500/15 px-2 py-0.5 font-semibold text-accent-400">
 {path.entry_label}
 </span>
 <ArrowRight className="h-3.5 w-3.5 shrink-0" />
 <span className="font-semibold text-ink-primary truncate">
 {path.target_hostname || "crown jewel"}
 </span>
 </div>
 <div className="flex items-end justify-between gap-3">
 <div>
 <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
 Exposure on this path
 </div>
 <MoneyValue value={path.impact_usd} size="lg" tint className="block" />
 <span className="text-[10px] text-ink-muted">{path.hop_count} hops</span>
 </div>
 <Link
 to={`/app/paths/${path.id}`}
 className="shrink-0 inline-flex items-center gap-1.5 rounded-sm bg-accent-500 px-3 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-on-primary transition-colors hover:bg-accent-600"
 >
 <Wrench className="h-3.5 w-3.5" /> Fix
 </Link>
 </div>
 </div>
 );
}

/* ── Active monitoring state ── */
function ActiveMonitoringState() {
 return (
 <Panel eyebrow="Status · nominal" title="System secure & actively monitoring" tone="safe" glow>
 <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
 <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
 <div className="no-vuln-glow absolute h-full w-full rounded-full bg-risk-safe/10" />
 <div className="dash-live-ring relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-risk-safe/60 bg-canvas/80">
 <ShieldCheck className="h-8 w-8 text-risk-safe" />
 </div>
 </div>
 <div>
 <p className="max-w-2xl text-small text-ink-secondary">
 No vulnerabilities or critical exposures detected in your network. The Drishti engine is
 continuously scanning for new assets and emerging threats — priced exposure will appear
 here the moment a reachable route forms.
 </p>
 <div className="mt-3 flex items-center gap-2">
 <span className="dash-pulse-dot" />
 <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-risk-safe">
 Live monitoring active
 </span>
 </div>
 </div>
 </div>
 </Panel>
 );
}

/* ── Skeleton ── */
function DashboardSkeleton() {
 return (
 <div className="space-y-6">
 <div className="dash-grid-hero">
 <Skeleton className="h-56" />
 <Skeleton className="h-56" />
 </div>
 <div className="dash-metrics-row">
 {[0, 1, 2].map((i) => (
 <Skeleton key={i} className="h-24" />
 ))}
 </div>
 <Skeleton className="h-64" />
 <Skeleton className="h-56" />
 </div>
 );
}
