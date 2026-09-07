// Drishti — Premium RoutePath visualization component
/** Renders a visual hop-by-hop attack path with animation and details.
 * Premium: framer-motion entrance, packet animation, progress fill, hover effects.
 */
import { motion } from "framer-motion";
import { ArrowRight, AlertTriangle, ShieldCheck } from "lucide-react";

export interface HopNode {
 id: string;
 label: string;
 type: "source" | "entry" | "dmz" | "internal" | "crown" | "safe";
 vuln?: string;
 ports?: string[];
 active?: boolean;
}

interface RoutePathProps {
 hops: HopNode[];
 exposure: number;
 likelihood: number;
 className?: string;
}

const HOP_COLORS: Record<string, string> = {
 source: "#ef4655",
 entry: "#f59e42",
 dmz: "#f59e42",
 internal: "#38c6f4",
 crown: "#ff5e24",
 safe: "#2ec27e",
};

const hopVariants = {
 hidden: { opacity: 0, scale: 0.5, y: 20 },
 visible: (i: number) => ({
 opacity: 1,
 scale: 1,
 y: 0,
 transition: {
 delay: i * 0.12,
 duration: 0.5,
 ease: [0.16, 1, 0.3, 1],
 },
 }),
};

const lineDrawVariants = {
 hidden: { scaleX: 0, opacity: 0 },
 visible: {
 scaleX: 1,
 opacity: 1,
 transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
 },
};

const statVariants = {
 hidden: { opacity: 0, y: 16 },
 visible: (i: number) => ({
 opacity: 1,
 y: 0,
 transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
 }),
};

export function RoutePath({ hops, exposure, likelihood, className = "" }: RoutePathProps) {
 const likColor = likelihood > 0.7 ? "#ef4655" : likelihood > 0.4 ? "#f59e42" : "#2ec27e";

 return (
 <div className={`space-y-0 ${className}`}>
 {/* Legend */}
 <motion.div
 className="mb-6 flex flex-wrap gap-4 text-xs font-mono text-ink-muted"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ duration: 0.4 }}
 >
 {[
 { color: "#ef4655", label: "Source / External" },
 { color: "#f59e42", label: "Entry Point" },
 { color: "#38c6f4", label: "Internal" },
 { color: "#ff5e24", label: "Crown Jewel" },
 { color: "#2ec27e", label: "Secure Hop" },
 ].map((item) => (
 <div key={item.label} className="flex items-center gap-1.5">
 <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}55` }} />
 {item.label}
 </div>
 ))}
 </motion.div>

 {/* Path visualization */}
 <div className="relative flex items-start gap-2 overflow-x-auto pb-4">
 {/* Animated connection line */}
 <motion.div
 className="absolute top-5 left-0 right-0 h-0.5 origin-left"
 style={{
 background: `linear-gradient(90deg, ${likColor}66, ${likColor}33)`,
 }}
 variants={lineDrawVariants}
 initial="hidden"
 animate="visible"
 />

 {/* Animated progress fill */}
 <motion.div
 className="absolute top-5 left-0 h-0.5 origin-left"
 style={{ background: `linear-gradient(90deg, ${likColor}, ${likColor}88)` }}
 initial={{ scaleX: 0 }}
 animate={{ scaleX: 1 }}
 transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
 />

 {hops.map((hop, i) => {
 const color = HOP_COLORS[hop.type] || "#6b7a94";
 const isLast = i === hops.length - 1;

 return (
 <motion.div
 key={hop.id}
 custom={i}
 variants={hopVariants}
 initial="hidden"
 animate="visible"
 className="flex flex-col items-center gap-2 relative z-10"
 style={{ minWidth: "100px" }}
 >
 {/* Hop circle */}
 <motion.div
 className="relative flex h-12 w-12 items-center justify-center rounded-full border-2"
 style={{
 borderColor: color,
 backgroundColor: `${color}20`,
 boxShadow: `0 0 20px ${color}30`,
 }}
 whileHover={{ scale: 1.12, boxShadow: `0 0 32px ${color}50` }}
 transition={{ type: "spring", stiffness: 400, damping: 15 }}
 >
 <span className="font-mono text-xs font-bold" style={{ color }}>
 {i + 1}
 </span>

 {/* Active pulse ring */}
 {hop.active !== false && (
 <motion.div
 className="absolute -inset-1 rounded-full"
 style={{ border: `1.5px solid ${color}40` }}
 animate={{
 scale: [1, 1.25, 1],
 opacity: [0.4, 0.1, 0.4],
 }}
 transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
 />
 )}

 {/* Vulnerability indicator */}
 {hop.vuln && (
 <motion.span
 className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-risk-critical text-[8px] font-bold text-white"
 initial={{ scale: 0 }}
 animate={{ scale: 1 }}
 transition={{ delay: i * 0.12 + 0.3, type: "spring", stiffness: 500 }}
 whileHover={{ scale: 1.2 }}
 >
 <AlertTriangle size={10} />
 </motion.span>
 )}
 </motion.div>

 {/* Hop label */}
 <div className="text-center">
 <div className="font-mono text-xs font-semibold text-ink-primary whitespace-nowrap">
 {hop.label}
 </div>
 {hop.ports && (
 <div className="font-mono text-[10px] text-ink-muted mt-0.5">
 Ports: {hop.ports.join(", ")}
 </div>
 )}
 {hop.vuln && (
 <motion.div
 className="mt-1 flex items-center gap-1 justify-center"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ delay: i * 0.12 + 0.4 }}
 >
 <AlertTriangle size={10} className="text-risk-critical" />
 <span className="text-[10px] text-risk-critical font-semibold">{hop.vuln}</span>
 </motion.div>
 )}
 </div>
 </motion.div>
 );
 })}
 </div>

 {/* Summary stats */}
 <motion.div
 className="mt-6 grid grid-cols-3 gap-4"
 initial="hidden"
 animate="visible"
 >
 <motion.div custom={0} variants={statVariants} className="rounded-xl border border-hairline bg-ink/[0.02] p-4">
 <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
 Total exposure
 </div>
 <motion.div
 className="font-mono text-lg font-bold text-ink-primary"
 initial={{ opacity: 0, y: 8 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.5 }}
 >
 ${exposure.toLocaleString()}
 </motion.div>
 </motion.div>

 <motion.div custom={1} variants={statVariants} className="rounded-xl border border-hairline bg-ink/[0.02] p-4">
 <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
 Likelihood
 </div>
 <div className="flex items-center gap-2">
 <div className="flex-1 h-2 rounded-full bg-ink/10 overflow-hidden">
 <motion.div
 className="h-full rounded-full"
 style={{ backgroundColor: likColor }}
 initial={{ width: 0 }}
 animate={{ width: `${likelihood * 100}%` }}
 transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
 />
 </div>
 <motion.span
 className="font-mono text-sm font-bold text-ink-primary"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ delay: 1.2 }}
 >
 {(likelihood * 100).toFixed(0)}%
 </motion.span>
 </div>
 </motion.div>

 <motion.div custom={2} variants={statVariants} className="rounded-xl border border-hairline bg-ink/[0.02] p-4">
 <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
 Hops
 </div>
 <div className="font-mono text-lg font-bold text-ink-primary">{hops.length}</div>
 </motion.div>
 </motion.div>
 </div>
 );
}
