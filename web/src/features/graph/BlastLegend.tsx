// Drishti v0.1 — premium blast radius color legend with animated ping | 2026-09-07
import { RISK_HEX } from "../../lib/format";

const ITEMS = [
 { hex: RISK_HEX.safe, label: "Low", cls: "graph-legend__dot--safe" },
 { hex: RISK_HEX.medium, label: "Medium", cls: "graph-legend__dot--medium" },
 { hex: RISK_HEX.high, label: "High", cls: "graph-legend__dot--high" },
 { hex: RISK_HEX.critical, label: "Critical / blast radius", cls: "graph-legend__dot--critical" },
];

export function BlastLegend() {
 return (
 <div className="graph-legend">
 <div className="graph-legend__title">Risk temperature</div>
 <div className="graph-legend__list">
 {ITEMS.map((i) => (
 <div key={i.label} className="graph-legend__item">
 <span className={`graph-legend__dot-wrap ${i.cls}`}>
 <span className="graph-legend__dot" style={{ background: i.hex }} />
 <span className="graph-legend__dot-ping" aria-hidden />
 </span>
 {i.label}
 </div>
 ))}
 </div>
 </div>
 );
}
