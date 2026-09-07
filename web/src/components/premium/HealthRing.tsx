// Drishti — premium circular health/risk indicator ring
import { useEffect, useRef } from "react";
import clsx from "clsx";
import { riskBucket, RISK_HEX, type RiskToken } from "../../lib/format";

const COLOR_MAP: Record<RiskToken, { ring: string; text: string; bg: string }> = {
 safe: { ring: "#2ec27e", text: "#2ec27e", bg: "rgba(46,194,126,0.08)" },
 medium: { ring: "#f59e42", text: "#f59e42", bg: "rgba(245,158,66,0.08)" },
 high: { ring: "#f0663c", text: "#f0663c", bg: "rgba(240,102,60,0.08)" },
 critical:{ ring: "#ef4655", text: "#ef4655", bg: "rgba(239,70,85,0.08)" },
};

export function HealthRing({
 score,
 size = 80,
 strokeWidth = 6,
}: {
 score: number | null | undefined;
 size?: number;
 strokeWidth?: number;
}) {
 const bucket = riskBucket(score);
 const colors = COLOR_MAP[bucket];
 const radius = (size - strokeWidth) / 2;
 const circumference = 2 * Math.PI * Math.max(radius, 1);
 const targetRatio = score != null ? Math.min(score / 100, 1) : 0;
 const animatedRef = useRef<SVGCircleElement>(null);
 const mountRef = useRef(true);

 // Animate the stroke-dashoffset on mount
 useEffect(() => {
 if (!animatedRef.current) return;
 const el = animatedRef.current;
 // Start at full dashoffset (empty)
 el.style.strokeDashoffset = String(circumference);
 el.style.transition = "none";
 // Force reflow
 el.getBoundingClientRect();
 // Animate to target
 const offset = circumference * (1 - targetRatio);
 el.style.transition = `stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)`;
 el.style.strokeDashoffset = String(offset);
 mountRef.current = false;
 // Cleanup not strictly needed but keeps semantics
 return () => {
 if (animatedRef.current) {
 animatedRef.current.style.transition = "none";
 }
 };
 }, [circumference, targetRatio]);

 const displayScore = score != null ? score.toFixed(1) : "—";
 const fontSize = size < 50 ? 12 : size < 70 ? 14 : 16;
 const glowFilter =
 bucket === "critical"
 ? `drop-shadow(0 0 4px ${colors.ring}80)`
 : bucket === "high"
 ? `drop-shadow(0 0 3px ${colors.ring}40)`
 : "none";

 return (
 <div
 className="relative inline-flex shrink-0"
 style={{
 width: size,
 height: size,
 filter: glowFilter,
 backgroundColor: colors.bg,
 borderRadius: "50%",
 padding: strokeWidth,
 }}
 >
 <svg
 width={size - strokeWidth}
 height={size - strokeWidth}
 viewBox={`0 0 ${size - strokeWidth} ${size - strokeWidth}`}
 className="-rotate-90"
 >
 {/* Background track */}
 <circle
 cx={(size - strokeWidth) / 2}
 cy={(size - strokeWidth) / 2}
 r={radius}
 fill="none"
 stroke="rgba(255,255,255,0.06)"
 strokeWidth={strokeWidth}
 />
 {/* Animated fill */}
 <circle
 ref={animatedRef}
 cx={(size - strokeWidth) / 2}
 cy={(size - strokeWidth) / 2}
 r={radius}
 fill="none"
 stroke={colors.ring}
 strokeWidth={strokeWidth}
 strokeLinecap="round"
 strokeDasharray={circumference}
 style={{
 transition: mountRef.current ? "none" : `stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)`,
 }}
 />
 </svg>
 {/* Center label */}
 <div
 className="absolute inset-0 flex flex-col items-center justify-center"
 style={{ rotate: "0deg" /* cancel SVG rotation for text */ }}
 >
 <span
 className="font-mono font-bold leading-none"
 style={{ color: colors.text, fontSize }}
 >
 {displayScore}
 </span>
 </div>
 </div>
 );
}
