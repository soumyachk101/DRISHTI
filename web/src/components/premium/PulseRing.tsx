// Drishti — pulsing ring indicator | 2026-09-02
import clsx from "clsx";

interface PulseRingProps {
 color?: string;
 size?: number; // dot diameter in px, default 12
 active?: boolean;
 label?: string;
 /** number of concentric rings, 2-3 staggered */
 rings?: number;
}

export function PulseRing({
 color = "#ff5e24",
 size = 12,
 active = true,
 label,
 rings = 3,
}: PulseRingProps) {
 const ringDelays = [0, 0.6, 1.2];

 return (
 <span className="relative inline-flex items-center justify-center" style={{ width: size * 3, height: size * 3 }}>
 {active &&
 ringDelays.slice(0, rings).map((delay, i) => (
 <span
 key={i}
 aria-hidden
 className="absolute rounded-full animate-pulse-ring"
 style={
 {
 width: size * 2,
 height: size * 2,
 backgroundColor: color,
 opacity: 0.35,
 animationDelay: `${delay}s`,
 }
 }
 />
 ))}
 <span
 className="relative rounded-full"
 style={{
 width: size,
 height: size,
 backgroundColor: color,
 boxShadow: `0 0 8px ${color}60`,
 }}
 />
 {label && <span className="ml-2 text-micro text-ink-secondary">{label}</span>}
 </span>
 );
}
