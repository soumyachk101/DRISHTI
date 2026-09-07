// Drishti v0.1 — asset inventory listing page (premium) | 11-Jul-2026
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "../../api/client";
import { RiskPill } from "../../components/RiskPill";
import { MiniStat } from "../../components/StatCard";
import { AssetCard } from "./AssetsPremium";
import { Card, EmptyState, ErrorState, Skeleton } from "../../components/primitives";
import ScrollReveal from "../../components/ui/ScrollReveal";
import { money } from "../../lib/format";

export function AssetsPage() {
 const q = useQuery({ queryKey: ["assets"], queryFn: () => api.assets() });
 const totalValue = (q.data ?? []).reduce((s, a) => s + a.business_value, 0);
 const exposed = (q.data ?? []).filter((a) => a.internet_facing).length;
 const critical = (q.data ?? []).filter((a) => a.criticality === "critical").length;

 return (
 <div className="relative z-10 mx-auto max-w-5xl p-6">
 {/* Premium header with ScrollReveal */}
 <ScrollReveal direction="up" duration={0.5}>
 <header className="mb-6">
 <div className="text-small uppercase tracking-[0.02em] text-ink-muted">Assets</div>
 <h1 className="font-display text-display text-ink-primary">Network inventory</h1>
 </header>
 </ScrollReveal>

 {q.data && q.data.length > 0 && (
 <ScrollReveal direction="up" duration={0.5} delay={0.1}>
 <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
 <MiniStat label="Total assets" value={q.data.length} className="count-badge-pop" />
 <MiniStat label="Internet-facing" value={exposed} toneClass="text-risk-high" />
 <MiniStat label="Critical" value={critical} toneClass="text-risk-critical" />
 <MiniStat label="Total value" value={money(totalValue)} />
 </div>
 </ScrollReveal>
 )}

 {/* Filter / Sort Controls */}
 <ScrollReveal direction="up" duration={0.4} delay={0.15}>
 <div className="mb-4 flex flex-wrap gap-3">
 <div className="flex items-center gap-2 text-xs text-ink-muted">
 <span className="font-mono uppercase tracking-wider">Filter by:</span>
 <span className="px-2.5 py-1 rounded-md bg-accent-500/10 text-accent-600 font-semibold text-[11px] transition-colors">
 All
 </span>
 <span className="px-2.5 py-1 rounded-md border border-edge-subtle text-ink-secondary text-[11px] hover:border-accent-500/30 hover:text-accent-400 transition-colors cursor-pointer">
 Critical
 </span>
 <span className="px-2.5 py-1 rounded-md border border-edge-subtle text-ink-secondary text-[11px] hover:border-accent-500/30 hover:text-accent-400 transition-colors cursor-pointer">
 Internet-facing
 </span>
 </div>
 </div>
 </ScrollReveal>

 {q.isLoading && <Skeleton className="h-72" />}
 {q.isError && <ErrorState message="Couldn't load assets." onRetry={() => q.refetch()} />}
 {q.data?.length === 0 && (
 <EmptyState
 title="No assets"
 hint="Seed the demo network first."
 />
 )}
 {q.data && q.data.length > 0 && (
 <ScrollReveal direction="up" duration={0.6} delay={0.2}>
 {/* Premium card grid */}
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
 {q.data.map((a, i) => (
 <AssetCard key={a.id} asset={a} index={i} />
 ))}
 </div>
 </ScrollReveal>
 )}
 </div>
 );
}
