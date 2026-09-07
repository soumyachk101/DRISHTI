// Drishti — Premium AttackMap SVG network topology
/** Renders an interactive SVG network topology showing attack paths
 * through the user's infrastructure with animated data flow.
 * Premium: framer-motion entrance, glow pulses, particle streams,
 * hover tooltips, click selection, animated path drawing.
 */
import { useMemo } from "react";
import { motion } from "framer-motion";

export interface AttackMapNode {
 id: string;
 label: string;
 type: "source" | "entry" | "dmz" | "internal" | "crown" | "safe";
 x: number;
 y: number;
 active?: boolean;
 vulnCount?: number;
 subtitle?: string;
}

export interface AttackMapEdge {
 from: string;
 to: string;
 active?: boolean;
 packets?: number;
}

interface AttackMapProps {
 nodes: AttackMapNode[];
 edges: AttackMapEdge[];
 width?: number;
 height?: number;
 className?: string;
 onNodeClick?: (node: AttackMapNode) => void;
 hoveredNode?: string | null;
}

const NODE_COLORS: Record<string, string> = {
 source: "#ef4655",
 entry: "#f59e42",
 dmz: "#f59e42",
 internal: "#38c6f4",
 crown: "#ff5e24",
 safe: "#2ec27e",
};

const NODE_RADIUS = 14;
const RING_RADIUS = 22;

const nodeVariants = {
 hidden: { opacity: 0, scale: 0 },
 visible: (i: number) => ({
 opacity: 1,
 scale: 1,
 transition: {
 delay: i * 0.06,
 duration: 0.5,
 ease: [0.16, 1, 0.3, 1],
 },
 }),
};

const pulseRingVariants = {
 pulse: {
 scale: [1, 1.3, 1],
 opacity: [0.4, 0.15, 0.4],
 transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
 },
};

const edgeDrawVariants = {
 hidden: { pathLength: 0, opacity: 0 },
 visible: (i: number) => ({
 pathLength: 1,
 opacity: 1,
 transition: {
 delay: i * 0.08,
 duration: 0.8,
 ease: [0.16, 1, 0.3, 1],
 },
 }),
};

const particleVariants = {
 flow: (i: number) => ({
 offsetDistance: ["0%", "100%"],
 transition: {
 delay: i * 0.15,
 duration: 1.8,
 repeat: Infinity,
 ease: "linear",
 },
 }),
};

export function AttackMap({
 nodes,
 edges,
 width = 800,
 height = 420,
 className = "",
 onNodeClick,
 hoveredNode,
}: AttackMapProps) {
 const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

 const edgeKey = useMemo(
 () => edges.map((e) => `${e.from}-${e.to}`).join("|"),
 [edges],
 );

 return (
 <div className={`relative ${className}`}>
 <svg
 viewBox={`0 0 ${width} ${height}`}
 className="w-full h-auto"
 style={{ filter: "drop-shadow(0 0 24px rgba(255,94,36,0.04))" }}
 >
 <defs>
 {/* Soft glow filter */}
 <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
 <feGaussianBlur stdDeviation="5" result="blur" />
 <feMerge>
 <feMergeNode in="blur" />
 <feMergeNode in="SourceGraphic" />
 </feMerge>
 </filter>

 {/* Radial glow for active nodes */}
 <radialGradient id="nodeGlow">
 <stop offset="0%" stopColor="#ff5e24" stopOpacity="0.35" />
 <stop offset="100%" stopColor="#ff5e24" stopOpacity="0" />
 </radialGradient>

 {/* Attack gradient */}
 <linearGradient id="attackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
 <stop offset="0%" stopColor="#ff5e24" stopOpacity="0.9" />
 <stop offset="50%" stopColor="#ef4655" stopOpacity="0.6" />
 <stop offset="100%" stopColor="#ef4655" stopOpacity="0.2" />
 </linearGradient>

 {/* Grid pattern */}
 <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
 <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.018)" strokeWidth="1" />
 </pattern>
 </defs>

 {/* Background grid */}
 <rect width={width} height={height} fill="url(#grid)" />

 {/* Edges */}
 {edges.map((edge, i) => {
 const from = nodeMap.get(edge.from);
 const to = nodeMap.get(edge.to);
 if (!from || !to) return null;
 const isActive = edge.active ?? false;

 return (
 <g key={`edge-${edge.from}-${edge.to}-${i}`}>
 <motion.line
 variants={edgeDrawVariants}
 initial="hidden"
 animate="visible"
 custom={i}
 x1={from.x * width}
 y1={from.y * height}
 x2={to.x * width}
 y2={to.y * height}
 stroke={isActive ? "url(#attackGrad)" : "rgba(255,255,255,0.06)"}
 strokeWidth={isActive ? 2.5 : 1}
 strokeLinecap="round"
 />

 {/* Flowing particles on active edges */}
 {isActive && (
 <>
 {[0, 1, 2].map((p) => (
 <circle key={p} r={2.5} fill="#ff5e24" filter="url(#glow)">
 <animateMotion
 dur={`${2.0 + p * 0.4 + Math.random() * 0.5}s`}
 repeatCount="indefinite"
 begin={`${p * 0.6}s`}
 path={`M ${from.x * width} ${from.y * height} L ${to.x * width} ${to.y * height}`}
 />
 </circle>
 ))}
 </>
 )}
 </g>
 );
 })}

 {/* Nodes */}
 {nodes.map((node, i) => {
 const color = NODE_COLORS[node.type] || "#6b7a94";
 const isActive = node.active ?? false;
 const hasVuln = (node.vulnCount ?? 0) > 0;
 const isHovered = hoveredNode === node.id;
 const isDimmed = hoveredNode && !isHovered;

 return (
 <motion.g
 key={node.id}
 custom={i}
 variants={nodeVariants}
 initial="hidden"
 animate="visible"
 className="attack-node"
 style={{
 cursor: onNodeClick ? "pointer" : "default",
 opacity: isDimmed ? 0.25 : 1,
 }}
 onClick={() => onNodeClick?.(node)}
 >
 {/* Active pulse ring */}
 {isActive && (
 <motion.circle
 cx={node.x * width}
 cy={node.y * height}
 r={RING_RADIUS}
 fill="none"
 stroke={color}
 strokeWidth="1.5"
 variants={pulseRingVariants}
 animate="pulse"
 />
 )}

 {/* Glow background for active/hovered */}
 {(isActive || isHovered) && (
 <circle
 cx={node.x * width}
 cy={node.y * height}
 r={RING_RADIUS + 12}
 fill="url(#nodeGlow)"
 opacity={isHovered ? 0.5 : 0.25}
 />
 )}

 {/* Node circle */}
 <motion.circle
 cx={node.x * width}
 cy={node.y * height}
 r={NODE_RADIUS}
 fill="#0a0c0f"
 stroke={color}
 strokeWidth={isHovered ? 2.5 : 2}
 filter={isActive || isHovered ? "url(#glow)" : "none"}
 whileHover={{ scale: 1.15 }}
 transition={{ type: "spring", stiffness: 400, damping: 20 }}
 />

 {/* Inner dot — bigger when active */}
 <circle
 cx={node.x * width}
 cy={node.y * height}
 r={hasVuln ? 5 : 3}
 fill={color}
 opacity={isActive ? 0.95 : 0.6}
 filter={isActive ? "url(#glow)" : "none"}
 />

 {/* Vulnerability badge */}
 {hasVuln && (
 <motion.circle
 cx={node.x * width + NODE_RADIUS - 2}
 cy={node.y * height - NODE_RADIUS + 2}
 r={7}
 fill="#ef4655"
 stroke="#0a0c0f"
 strokeWidth="1.5"
 initial={{ scale: 0 }}
 animate={{ scale: 1 }}
 transition={{ delay: i * 0.06 + 0.3, type: "spring" }}
 whileHover={{ scale: 1.2 }}
 >
 <title>{node.vulnCount} vulns</title>
 </motion.circle>
 )}

 {/* Subtitle / IP label */}
 {node.subtitle && (
 <text
 x={node.x * width}
 y={node.y * height + NODE_RADIUS + 26}
 textAnchor="middle"
 fill={isActive ? "#989ea4" : "#5c6066"}
 fontSize="8"
 fontFamily="var(--font-family-mono, 'JetBrains Mono', monospace)"
 letterSpacing="0.04em"
 >
 {node.subtitle}
 </text>
 )}

 {/* Main label */}
 <motion.text
 x={node.x * width}
 y={node.y * height + NODE_RADIUS + 38}
 textAnchor="middle"
 fill={isActive ? "#e6e6e6" : isHovered ? "#cccccc" : "#6b7a94"}
 fontSize="10"
 fontWeight={isActive ? "600" : "500"}
 fontFamily="var(--font-family-mono, 'JetBrains Mono', monospace)"
 letterSpacing="0.05em"
 initial={{ opacity: 0, y: 5 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: i * 0.06 + 0.2, duration: 0.4 }}
 >
 {node.label}
 </motion.text>
 </motion.g>
 );
 })}
 </svg>

 {/* Legend */}
 <div className="mt-3 flex flex-wrap gap-3 text-[10px] font-mono text-ink-muted">
 {[
 { color: "#ef4655", label: "Source / External" },
 { color: "#f59e42", label: "Entry Point" },
 { color: "#38c6f4", label: "Internal" },
 { color: "#ff5e24", label: "Crown Jewel" },
 { color: "#2ec27e", label: "Secure" },
 ].map((item) => (
 <div key={item.label} className="flex items-center gap-1.5">
 <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}55` }} />
 {item.label}
 </div>
 ))}
 </div>
 </div>
 );
}
