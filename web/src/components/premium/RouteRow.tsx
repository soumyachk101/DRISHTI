import { motion } from "framer-motion";
import { Shield, Activity } from "lucide-react";

export interface RouteRowData {
 id: string;
 name: string;
 likelihood: number; // 0–1
 exposure: number; // dollars
 riskScore: number; // 0–100
 hops: number;
 vuln: string;
 remediated?: boolean;
}

interface RouteRowProps {
 route?: RouteRowData;
 index?: number;
 onSelect?: (id: string) => void;
 isSelected?: boolean;
 rank?: number;
 entry_label?: string;
 target_hostname?: string | null;
 hop_count?: number;
 path_risk?: number;
 impact_usd?: number;
}

export function RouteRow({
 route,
 index = 0,
 onSelect,
 isSelected,
 rank,
 entry_label,
 target_hostname,
 hop_count,
 path_risk,
 impact_usd,
}: RouteRowProps) {
 const effectiveRoute: RouteRowData = route || {
   id: String(rank || 0),
   name: `${entry_label || "Internet"} → ${target_hostname || "Crown Jewel"}`,
   likelihood: Math.min((path_risk || 0) / 100, 1),
   exposure: impact_usd || 0,
   riskScore: path_risk || 0,
   hops: hop_count || 1,
   vuln: `${hop_count || 1} hops to target`,
 };
 const effectiveIndex = index ?? ((rank ?? 1) - 1);

 const riskColor =
   effectiveRoute.riskScore >= 80
     ? "#ef4655"
     : effectiveRoute.riskScore >= 50
     ? "#f59e42"
     : effectiveRoute.riskScore >= 25
     ? "#e5c453"
     : "#2ec27e";

 return (
 <motion.div
 className="route-row"
 initial={{ opacity: 0, x: -20 }}
 whileInView={{ opacity: 1, x: 0 }}
 viewport={{ once: true }}
 transition={{
 duration: 0.5,
 delay: effectiveIndex * 0.06,
 ease: [0.16, 1, 0.3, 1],
 }}
 whileHover={{ x: 6, scale: 1.01 }}
 onClick={() => onSelect?.(effectiveRoute.id)}
 style={{
 display: "grid",
 gridTemplateColumns: "2fr 1fr 1.2fr 0.8fr 1fr",
 alignItems: "center",
 gap: "1rem",
 padding: "1rem 1.25rem",
 background: isSelected
 ? "rgba(234, 88, 12, 0.08)"
 : "rgba(255,255,255,0.02)",
 border: `1px solid ${isSelected ? "rgba(234,88,12,0.3)" : "rgba(255,255,255,0.05)"}`,
 borderRadius: "12px",
 cursor: onSelect ? "pointer" : "default",
 position: "relative",
 overflow: "hidden",
 transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
 }}
 >
 {/* Risk accent bar */}
 <div
 style={{
 position: "absolute",
 left: 0,
 top: "15%",
 bottom: "15%",
 width: 3,
 borderRadius: 3,
 background: riskColor,
 opacity: isSelected ? 1 : 0.4,
 transition: "opacity 0.3s ease",
 }}
 />

 {/* Route name + vuln */}
 <div>
 <div
 style={{
 display: "flex",
 alignItems: "center",
 gap: "0.5rem",
 marginBottom: "0.25rem",
 }}
 >
 <Shield size={14} style={{ color: riskColor }} />
 <span
 style={{
 fontFamily: "var(--font-family-display, 'Space Grotesk', sans-serif)",
 fontSize: "0.95rem",
 fontWeight: 700,
 color: "#ffffff",
 }}
 >
 {effectiveRoute.name}
 </span>
 {effectiveRoute.remediated && (
 <span
 style={{
 fontSize: "0.65rem",
 background: "rgba(46,194,126,0.1)",
 color: "#2ec27e",
 border: "1px solid rgba(46,194,126,0.3)",
 padding: "0.1rem 0.4rem",
 borderRadius: "4px",
 fontWeight: 800,
 fontFamily: "var(--font-family-mono, monospace)",
 }}
 >
 PATCHED
 </span>
 )}
 </div>
 <div
 style={{
 fontFamily: "var(--font-family-mono, monospace)",
 fontSize: "0.7rem",
 color: "#989ea4",
 marginLeft: "1.25rem",
 }}
 >
 {effectiveRoute.vuln}
 </div>
 </div>

 {/* Hops */}
 <div
 style={{
 display: "flex",
 alignItems: "center",
 gap: "0.35rem",
 fontFamily: "var(--font-family-mono, monospace)",
 fontSize: "0.85rem",
 color: "#e2e8f0",
 fontWeight: 600,
 }}
 >
 <Activity size={13} color="#989ea4" />
 {effectiveRoute.hops} hops
 </div>

 {/* Likelihood bar */}
 <div>
 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "center",
 marginBottom: "0.3rem",
 }}
 >
 <span
 style={{
 fontSize: "0.65rem",
 color: "#989ea4",
 fontWeight: 700,
 textTransform: "uppercase",
 letterSpacing: "0.05em",
 }}
 >
 Likelihood
 </span>
 <span
 style={{
 fontSize: "0.8rem",
 fontWeight: 800,
 color: riskColor,
 fontFamily: "var(--font-family-mono, monospace)",
 }}
 >
 {(effectiveRoute.likelihood * 100).toFixed(1)}%
 </span>
 </div>
 <div
 style={{
 height: 4,
 background: "rgba(255,255,255,0.06)",
 borderRadius: "999px",
 overflow: "hidden",
 }}
 >
 <motion.div
 initial={{ width: 0 }}
 whileInView={{ width: `${effectiveRoute.likelihood * 100}%` }}
 viewport={{ once: true }}
 transition={{ duration: 1, delay: index * 0.06 + 0.2, ease: [0.16, 1, 0.3, 1] }}
 style={{
 height: "100%",
 background: `linear-gradient(90deg, ${riskColor}, ${riskColor}cc)`,
 borderRadius: "999px",
 }}
 />
 </div>
 </div>

 {/* Exposure + Risk Score */}
 <div
 style={{
 display: "flex",
 alignItems: "center",
 justifyContent: "space-between",
 }}
 >
 <div>
 <div
 style={{
 fontSize: "0.65rem",
 color: "#989ea4",
 fontWeight: 700,
 textTransform: "uppercase",
 letterSpacing: "0.05em",
 marginBottom: "0.15rem",
 }}
 >
 Exposure
 </div>
 <div
 style={{
 fontSize: "1rem",
 fontWeight: 800,
 color: effectiveRoute.exposure > 500000 ? "#ef4655" : "#ffffff",
 fontFamily: "var(--font-family-mono, monospace)",
 }}
 >
 ${(effectiveRoute.exposure / 1000).toFixed(0)}K
 </div>
 </div>
 <motion.div
 initial={{ scale: 0 }}
 whileInView={{ scale: 1 }}
 viewport={{ once: true }}
 transition={{ delay: 0.3 + index * 0.06, type: "spring", stiffness: 300, damping: 20 }}
 style={{
 width: 44,
 height: 44,
 borderRadius: "50%",
 border: `2px solid ${riskColor}40`,
 background: `${riskColor}15`,
 display: "flex",
 alignItems: "center",
 justifyContent: "center",
 fontFamily: "var(--font-family-display, 'Space Grotesk', sans-serif)",
 fontSize: "0.9rem",
 fontWeight: 800,
 color: riskColor,
 }}
 >
 {effectiveRoute.riskScore}
 </motion.div>
 </div>
 </motion.div>
 );
}
