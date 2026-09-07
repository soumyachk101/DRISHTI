// Drishti — premium circular threat-level gauge | 2026-09-07
import { useId, useMemo } from "react";

const REDUCE = typeof window !== "undefined"
 ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
 : false;

interface ThreatLevelGaugeProps {
 /** 0–100. The fill arc and gradient stop position derive from this. */
 value: number;
 /** Optional label rendered in the center under the value. */
 label?: string;
  /** Outer size in px. */
 size?: number;
 /** Stroke thickness. */
 strokeWidth?: number;
 /** Tailwind-like className on the wrapping div. */
 className?: string;
}

/**
 * Animated circular gauge that paints itself on mount and shows a level label
 * ("NOMINAL" → "ELEVATED" → "CRITICAL") with the corresponding gradient color.
 */
export function ThreatLevelGauge({
 value,
 label = "Threat level",
 size = 220,
 strokeWidth = 14,
 className = "",
}: ThreatLevelGaugeProps) {
 const id = useId().replace(/:/g, "");
 const reduce = REDUCE;
 const radius = (size - strokeWidth * 2 - 8) / 2;
 const center = size / 2;
 const circumference = 2 * Math.PI * radius;
 const pct = Math.max(0, Math.min(value, 100)) / 100;
 const dashOffset = circumference * (1 - pct);

 // Color gradient: safe → warning → critical
 const level = useMemo(() => {
 if (value >= 75) return { name: "Critical", color: "#ef4655" };
 if (value >= 50) return { name: "Elevated", color: "#f59e42" };
 if (value >= 25) return { name: "Guarded", color: "#e5c453" };
 return { name: "Nominal", color: "#2ec27e" };
 }, [value]);

 const gradId = `tlg-grad-${id}`;

 return (
 <div
 className={`tlg-wrap ${className}`}
 style={{ width: size, height: size, position: "relative" }}
  role="img"
 aria-label={`Threat level ${level.name}, ${Math.round(value)} of 100`}
 >
 <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
 <defs>
 <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
 <stop offset="0%" stopColor="#2ec27e" />
 <stop offset="35%" stopColor="#e5c453" />
 <stop offset="65%" stopColor="#f59e42" />
 <stop offset="100%" stopColor="#ef4655" />
 </linearGradient>
 <filter id={`tlg-glow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
 <feGaussianBlur stdDeviation="3" result="blur" />
 <feMerge>
 <feMergeNode in="blur" />
 <feMergeNode in="SourceGraphic" />
 </feMerge>
 </filter>
 </defs>

 {/* Tick marks around the ring */}
 {Array.from({ length: 60 }).map((_, i) => {
 const angle = (i / 60) * 360 - 90;
 const rad = (angle * Math.PI) / 180;
  const isMajor = i % 5 === 0;
 const inner = radius - strokeWidth / 2 - 2;
 const outer = isMajor
 ? radius - strokeWidth / 2 - 8
 : radius - strokeWidth / 2 - 5;
 return (
 <line
 key={i}
 x1={center + inner * Math.cos(rad)}
 y1={center + inner * Math.sin(rad)}
 x2={center + outer * Math.cos(rad)}
 y2={center + outer * Math.sin(rad)}
 stroke={isMajor ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.08)"}
 strokeWidth={isMajor ? 1.5 : 1}
 strokeLinecap="round"
 />
 );
 })}

 {/* Track */}
 <circle
 cx={center}
 cy={center}
 r={radius}
 fill="none"
 stroke="rgba(255,255,255,0.05)"
 strokeWidth={strokeWidth}
 />

 {/* Foreground arc */}
 <circle
 cx={center}
 cy={center}
 r={radius}
 fill="none"
 stroke={`url(#${gradId})`}
 strokeWidth={strokeWidth}
 strokeLinecap="round"
 strokeDasharray={circumference}
 strokeDashoffset={dashOffset}
 transform={`rotate(-90 ${center} ${center})`}
 filter={`url(#tlg-glow-${id})`}
 style={{
 transition: reduce ? "none" : "stroke-dashoffset 1.6s cubic-bezier(0.16, 1, 0.3, 1)",
 }}
 />

 {/* End-cap marker */}
 <EndCap
 radius={radius}
 center={center}
 dashOffset={dashOffset}
 circumference={circumference}
 color={level.color}
 />
  </svg>

 <div
 className="tlg-center"
 style={{
 position: "absolute",
 inset: 0,
 display: "flex",
 flexDirection: "column",
 alignItems: "center",
 justifyContent: "center",
 pointerEvents: "none",
 }}
 >
 <div
 className="tlg-value"
 style={{
 fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
 fontSize: size * 0.32,
 fontWeight: 700,
 letterSpacing: "-0.04em",
 lineHeight: 1,
 color: level.color,
 textShadow: `0 0 24px ${level.color}60`,
 fontVariantNumeric: "tabular-nums",
 }}
 >
 {Math.round(value)}
 </div>
 <div
 className="tlg-label-name"
 style={{
 marginTop: 8,
 fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
 fontSize: size * 0.085,
 fontWeight: 700,
 letterSpacing: "0.08em",
 textTransform: "uppercase",
 color: level.color,
 }}
 >
 {level.name}
 </div>
 <div
 className="tlg-label-sub"
 style={{
 marginTop: 4,
 fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
 fontSize: size * 0.06,
 letterSpacing: "0.16em",
 textTransform: "uppercase",
 color: "rgba(255,255,255,0.45)",
 }}
 >
 {label}
 </div>
 </div>
 </div>
 );
}

function EndCap({
 radius,
 center,
 dashOffset,
 circumference,
 color,
}: {
  radius: number;
 center: number;
 dashOffset: number;
 circumference: number;
 color: string;
}) {
 // Convert dashOffset back to angle (start = -90deg)
 const traveled = circumference - dashOffset;
 const angle = (traveled / circumference) * 360 - 90;
 const rad = (angle * Math.PI) / 180;
 const x = center + radius * Math.cos(rad);
 const y = center + radius * Math.sin(rad);
 return (
 <g>
 <circle cx={x} cy={y} r={8} fill={color} opacity={0.25}>
 <animate
 attributeName="r"
 values="8;14;8"
 dur="2.4s"
  repeatCount="indefinite"
 />
 <animate
 attributeName="opacity"
 values="0.35;0;0.35"
 dur="2.4s"
 repeatCount="indefinite"
 />
 </circle>
 <circle cx={x} cy={y} r={4} fill={color} />
 </g>
 );
}
