// Drishti v0.1 — ranked attack paths listing (premium) | 11-Jul-2026
import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";
import { RiskPill } from "../../components/RiskPill";
import { MiniStat } from "../../components/StatCard";
import { PathCard } from "./PathsPremium";
import { Card, EmptyState, ErrorState, Skeleton } from "../../components/primitives";
import ScrollReveal from "../../components/ui/ScrollReveal";
import { money, percent } from "../../lib/format";

export function PathsPage() {
 const q = useQuery({ queryKey: ["paths"], queryFn: () => api.paths(25) });
 const topRisk = Math.max(0, ...(q.data ?? []).map((p) => p.path_risk));
 const highestImpact = Math.max(0, ...(q.data ?? []).map((p) => p.impact_usd));
 const distinctTargets = new Set((q.data ?? []).map((p) => p.target_asset_id)).size;

 return (
 <div className="relative z-10 mx-auto max-w-5xl p-6">
 {/* Premium header with ScrollReveal */}
 <ScrollReveal direction="up" duration={0.5}>
 <header className="mb-6">
 <div className="text-small uppercase tracking-[0.02em] text-ink-muted">Attack Paths</div>
 <h1 className="font-display text-display text-ink-primary">Ranked breach routes</h1>
 </header>
 </ScrollReveal>

 {q.data && q.data.length > 0 && (
 <ScrollReveal direction="up" duration={0.5} delay={0.1}>
 <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
 <MiniStat label="Ranked paths" value={q.data.length} />
 <MiniStat label="Targets at risk" value={distinctTargets} />
 <MiniStat label="Top path risk" value={topRisk.toFixed(1)} toneClass="text-risk-critical" />
 <MiniStat label="Highest impact" value={money(highestImpact)} />
 </div>
 </ScrollReveal>
 )}

 {q.isLoading && <Skeleton className="h-72" />}
 {q.isError && <ErrorState message="Couldn't load paths." onRetry={() => q.refetch()} />}
 {q.data?.length === 0 && (
 <EmptyState
 title="No attack paths"
 hint="Seed the demo network first."
 />
 )}
 {q.data && q.data.length > 0 && (
 <ScrollReveal direction="up" duration={0.6} delay={0.2}>
 <div className="space-y-4">
 {q.data.map((p, i) => (
 <PathCard key={p.id} path={p} index={i} />
 ))}
 </div>
 </ScrollReveal>
 )}
 </div>
 );
}
