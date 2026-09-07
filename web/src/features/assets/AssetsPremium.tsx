// Drishti — premium holographic asset card grid
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { AssetSummary } from "../../api/types";
import { HealthRing } from "../../components/premium/HealthRing";
import { RiskPill } from "../../components/RiskPill";
import { MoneyValue } from "../../components/MoneyValue";
import { Link } from "react-router-dom";

function getHealthScore(asset: AssetSummary): number | null {
 if (asset.risk_score != null) return 100 - asset.risk_score;
 return null;
}

export function AssetCard({
 asset,
 index,
 onSelect,
}: {
 asset: AssetSummary;
 index: number;
 onSelect?: (id: string) => void;
}) {
 const [mouseAngle, setMouseAngle] = useState(135);
 const cardRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
 const el = cardRef.current;
 if (!el) return;
 const handleMove = (e: MouseEvent) => {
 const rect = el.getBoundingClientRect();
 const x = e.clientX - rect.left;
 const y = e.clientY - rect.top;
 const angle = Math.round((Math.atan2(y - rect.height / 2, x - rect.width / 2) * 180) / Math.PI + 90);
 setMouseAngle(Math.max(0, Math.min(360, angle)));
 };
 const handleLeave = () => setMouseAngle(135);
 el.addEventListener("mousemove", handleMove);
 el.addEventListener("mouseleave", handleLeave);
 return () => {
 el.removeEventListener("mousemove", handleMove);
 el.removeEventListener("mouseleave", handleLeave);
 };
 }, []);

 const healthScore = getHealthScore(asset);
 const staggerClass = `asset-card-stagger-${Math.min(index, 7)}`;

 return (
 <div
 ref={cardRef}
 className={clsx("asset-card asset-card-enter", staggerClass, "p-5")}
 style={{ "--card-angle": `${mouseAngle}deg` } as React.CSSProperties}
 onClick={() => onSelect?.(asset.id)}
 role="link"
 tabIndex={0}
 onKeyDown={(e) => { if (e.key === "Enter") onSelect?.(asset.id); }}
 >
 <div className="flex items-start justify-between gap-3">
 {/* Left: host info */}
 <div className="min-w-0 flex-1">
 <Link
 to={`/app/assets/${asset.id}`}
 className="font-mono text-sm font-semibold text-ink-primary hover:text-accent-400 transition-colors block truncate"
 onClick={(e) => e.stopPropagation()}
 >
 {asset.hostname ?? asset.ip}
 </Link>
 <div className="font-mono text-[11px] text-ink-muted mt-0.5">{asset.ip}</div>
 <div className="flex items-center gap-2 mt-2">
 <span className="rounded-sm bg-black/5 px-1.5 py-0.5 text-[10px] font-mono text-ink-muted">
 {asset.asset_type}
 </span>
 {asset.zone && (
 <span className="rounded-sm bg-accent-500/10 px-1.5 py-0.5 text-[10px] font-mono text-accent-500">
 {asset.zone}
 </span>
 )}
 </div>
 </div>

 {/* Right: health ring */}
 <HealthRing score={healthScore} size={64} strokeWidth={5} />
 </div>

 {/* Bottom row: stats */}
 <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.04]">
 <div className="flex items-center gap-2">
 <RiskPill score={asset.risk_score} />
 <span className={clsx(
 "h-2 w-2 rounded-full",
 asset.internet_facing ? "bg-risk-high asset-status-active" : "bg-risk-safe",
 asset.internet_facing ? "text-risk-high" : "text-risk-safe"
 )} style={{ color: "inherit" }} />
 <span className="text-[10px] text-ink-muted">
 {asset.internet_facing ? "Internet-facing" : "Internal"}
 </span>
 </div>
 <div className="flex items-center gap-3">
 <div className="text-right">
 <div className="text-[9px] text-ink-muted uppercase tracking-wider">Blast</div>
 <div className="font-mono text-[11px] text-ink-secondary">{asset.blast_radius_count ?? 0}</div>
 </div>
 <MoneyValue value={asset.business_value} tint className="text-[11px]" />
 </div>
 </div>

 {asset.criticality === "critical" && (
 <div className="absolute top-3 right-3">
 <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-risk-critical bg-risk-critical/10 px-1.5 py-0.5 rounded-sm border border-risk-critical/20">
 CRITICAL
 </span>
 </div>
 )}
 </div>
 );
}
