import { motion } from "framer-motion";

export interface ZoneCardProps {
  name: string;
  cidr?: string;
  status?: "safe" | "warning" | "critical" | "info";
  nodeCount?: number;
  openVulns?: number;
  crownJewels?: number;
  asset_count?: number;
  worst_risk?: number;
  kind?: string;
  onClick?: () => void;
}

const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string }> = {
 safe: { color: "#2ec27e", bg: "rgba(46,194,126,0.1)", label: "SECURE" },
 warning: { color: "#e5c453", bg: "rgba(229,196,83,0.1)", label: "ELEVATED" },
 critical: { color: "#ef4655", bg: "rgba(239,70,85,0.1)", label: "CRITICAL" },
 info: { color: "#5c6066", bg: "rgba(92,96,102,0.1)", label: "SCANNING" },
};

export function ZoneCard({
  name,
  cidr,
  status,
  nodeCount,
  openVulns,
  crownJewels = 0,
  asset_count,
  worst_risk,
  kind,
  onClick,
}: ZoneCardProps) {
  const effectiveStatus = status || (worst_risk !== undefined ? (worst_risk >= 80 ? "critical" : worst_risk >= 50 ? "warning" : "safe") : "info");
  const cfg = STATUS_CONFIG[effectiveStatus] || STATUS_CONFIG.info;
  const effectiveNodes = nodeCount ?? asset_count ?? 0;
  const effectiveVulns = openVulns ?? (worst_risk !== undefined ? Math.round(worst_risk) : 0);
  const effectiveCidr = cidr || (kind ? `${kind} zone` : "Internal Subnet");

 return (
 <motion.div
 className="zone-card"
 initial={{ opacity: 0, y: 24, scale: 0.96 }}
 whileInView={{ opacity: 1, y: 0, scale: 1 }}
 viewport={{ once: true }}
 transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
 whileHover={{ y: -6, scale: 1.02 }}
 onClick={onClick}
 style={{
 background: "rgba(255,255,255,0.03)",
 backdropFilter: "blur(20px)",
 border: "1px solid rgba(255,255,255,0.08)",
 borderRadius: "var(--radius-card, 16px)",
 padding: "1.5rem",
 cursor: onClick ? "pointer" : "default",
 position: "relative",
 overflow: "hidden",
 boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
 transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
 }}
 >
 {/* Top accent line */}
 <div
 style={{
 position: "absolute",
 top: 0,
 left: 0,
 right: 0,
 height: 3,
 background: `linear-gradient(90deg, ${cfg.color}, transparent)`,
 borderRadius: "16px 16px 0 0",
 }}
 />

 {/* Status badge */}
 <div
 style={{
 display: "inline-flex",
 alignItems: "center",
 gap: "0.4rem",
 padding: "0.25rem 0.7rem",
 background: cfg.bg,
 border: `1px solid ${cfg.color}35`,
 borderRadius: "var(--radius-pill, 999px)",
 fontFamily: "var(--font-family-mono, 'JetBrains Mono', monospace)",
 fontSize: "0.7rem",
 fontWeight: 800,
 color: cfg.color,
 letterSpacing: "0.06em",
 marginBottom: "1rem",
 }}
 >
 <span
 style={{
 width: 6,
 height: 6,
 borderRadius: "50%",
 background: cfg.color,
 boxShadow: `0 0 6px ${cfg.color}`,
 animation: "livePulse 2s ease-in-out infinite",
 }}
 />
 {cfg.label}
 </div>

 {/* Zone name */}
 <h3
 style={{
 fontFamily: "var(--font-family-display, 'Space Grotesk', sans-serif)",
 fontSize: "1.25rem",
 fontWeight: 800,
 color: "#ffffff",
 margin: "0 0 0.25rem 0",
 letterSpacing: "-0.02em",
 }}
 >
 {name}
 </h3>
 <div
 style={{
 fontFamily: "var(--font-family-mono, 'JetBrains Mono', monospace)",
 fontSize: "0.75rem",
 color: "#989ea4",
 marginBottom: "1.25rem",
 }}
 >
 {effectiveCidr}
 </div>

 {/* Metrics */}
 <div
 style={{
 display: "grid",
 gridTemplateColumns: "repeat(3, 1fr)",
 gap: "0.75rem",
 }}
 >
 {[
 { label: "Nodes", value: effectiveNodes },
 { label: "Worst Risk", value: effectiveVulns, highlight: effectiveStatus === "critical" },
 { label: "Crown", value: crownJewels },
 ].map((m) => (
 <div
 key={m.label}
 style={{
 padding: "0.6rem 0.5rem",
 background: "rgba(255,255,255,0.02)",
 border: "1px solid rgba(255,255,255,0.05)",
 borderRadius: "8px",
 textAlign: "center",
 }}
 >
 <div
 style={{
 fontSize: "1.25rem",
 fontWeight: 800,
 color: m.highlight ? "#ef4655" : "#ffffff",
 fontFamily: "var(--font-family-display, 'Space Grotesk', sans-serif)",
 lineHeight: 1.2,
 }}
 >
 {m.value}
 </div>
 <div
 style={{
 fontSize: "0.65rem",
 color: "#989ea4",
 fontWeight: 700,
 textTransform: "uppercase",
 letterSpacing: "0.05em",
 fontFamily: "var(--font-family-mono, 'JetBrains Mono', monospace)",
 marginTop: "0.2rem",
 }}
 >
 {m.label}
 </div>
 </div>
 ))}
 </div>

 {/* Hover glow effect */}
 <div
 className="zone-card-glow"
 style={{
 position: "absolute",
 inset: 0,
 borderRadius: "inherit",
 background: `radial-gradient(circle at 50% 0%, ${cfg.color}10, transparent 70%)`,
 opacity: 0,
 transition: "opacity 0.4s ease",
 pointerEvents: "none",
 }}
 />
 <style>{`
 .zone-card:hover .zone-card-glow { opacity: 1; }
 @keyframes livePulse {
 0%, 100% { opacity: 1; box-shadow: 0 0 6px var(--glow-color, #4ade80); }
 50% { opacity: 0.4; box-shadow: 0 0 2px var(--glow-color, #4ade80); }
 }
 `}</style>
 </motion.div>
 );
}
