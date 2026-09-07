// Drishti — premium attack path visualization
import clsx from "clsx";
import type { PathSummary } from "../../api/types";
import { RISK_HEX, riskBucket } from "../../lib/format";
import { HealthRing } from "../../components/premium/HealthRing";
import { RiskPill } from "../../components/RiskPill";
import { MoneyValue } from "../../components/MoneyValue";

const MAX_HOPS_DISPLAY = 5;

export function PathCard({ path, index }: { path: PathSummary; index: number }) {
 const bucket = riskBucket(path.path_risk);
 const hex = RISK_HEX[bucket];
 const staggerClass = `path-card-stagger-${Math.min(index, 6)}`;

 // Build hop visualization nodes
 const hops = path.hop_count > 0
 ? Array.from({ length: Math.min(path.hop_count, MAX_HOPS_DISPLAY) }, (_, i) => i)
 : [];

 return (
 <div
 className={clsx(
 "path-card-enter",
 staggerClass,
 "relative rounded-xl border border-edge-subtle bg-bg-surface/50 p-5 transition-all duration-300",
 "hover:border-accent-500/30 hover:bg-bg-surface/70 hover:shadow-[0_0_30px_-8px_rgba(255,94,36,0.15)]",
 "cursor-pointer group"
 )}
 style={{ borderLeftWidth: "3px", borderLeftColor: hex }}
 >
 {/* Header row */}
 <div className="flex items-start justify-between gap-3 mb-3">
 <div className="flex-1 min-w-0">
 <div className="flex items-center gap-2">
 <span className="text-[10px] font-mono font-bold text-ink-muted w-5 shrink-0">
 #{String(index + 1).padStart(2, "0")}
 </span>
 <span className="rounded-sm bg-accent-500/15 px-1.5 py-0.5 text-[11px] font-mono text-accent-500 font-medium truncate">
 {path.entry_label}
 </span>
 </div>
 {path.target_hostname && (
 <div className="mt-1 font-mono text-sm text-ink-primary font-semibold truncate pl-7">
 {path.target_hostname}
 </div>
 )}
 </div>
 <div className="flex items-center gap-2 shrink-0">
 <RiskPill score={path.path_risk} />
 </div>
 </div>

 {/* Hop visualization */}
 {hops.length > 0 && (
 <div className="flex items-center gap-1 ml-7 mb-3 overflow-hidden">
 {hops.map((_, i) => (
 <div key={i} className="flex items-center gap-1">
 {/* Hop node */}
 <div
 className="path-node w-6 h-6 rounded-full flex items-center justify-center border"
 style={{
 borderColor: `${hex}60`,
 backgroundColor: `${hex}15`,
 }}
 >
 <span className="text-[9px] font-mono font-bold" style={{ color: hex }}>
 {i + 1}
 </span>
 </div>
 {/* Connector line (not after last) */}
 {i < hops.length - 1 && (
 <div className="flex-1 h-px min-w-[8px]" style={{
 backgroundColor: `${hex}30`,
 backgroundImage: `repeating-linear-gradient(90deg, ${hex}50, ${hex}50 4px, transparent 4px, transparent 8px)`,
 }} />
 )}
 </div>
 ))}
 {/* Truncation indicator */}
 {path.hop_count > MAX_HOPS_DISPLAY && (
 <span className="text-[9px] font-mono text-ink-muted ml-1">
 +{path.hop_count - MAX_HOPS_DISPLAY}
 </span>
 )}
 </div>
 )}

 {/* Metrics footer */}
 <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.04] ml-7">
 <div className="flex items-center gap-4">
 <div>
 <span className="text-[9px] text-ink-muted uppercase tracking-wider block">Hops</span>
 <span className="font-mono text-[11px] text-ink-secondary">{path.hop_count}</span>
 </div>
 <div>
 <span className="text-[9px] text-ink-muted uppercase tracking-wider block">Likelihood</span>
 <span className="font-mono text-[11px] text-ink-secondary">{Math.round(path.likelihood * 100)}%</span>
 </div>
 </div>
 <MoneyValue value={path.impact_usd} tint className="text-[11px]" />
 </div>
 </div>
 );
}
