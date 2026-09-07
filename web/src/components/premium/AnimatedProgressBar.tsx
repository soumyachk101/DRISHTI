// Drishti — premium animated progress bar with shimmer
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export function AnimatedProgressBar({
 value,
 color = "#ff5e24",
 height = 8,
 showLabel = false,
 label,
}: {
 value: number; // 0-100
 color?: string;
 height?: number;
 showLabel?: boolean;
 label?: string;
}) {
 const barRef = useRef<HTMLDivElement>(null);
 const [animatedWidth, setAnimatedWidth] = useState(0);

 useEffect(() => {
 const target = Math.min(Math.max(value, 0), 100);
 const el = barRef.current;
 if (!el) return;

 // Reset and animate
 el.style.width = "0%";
 el.style.transition = "none";
 el.getBoundingClientRect();

 const duration = 900;
 const start = performance.now();

 const tick = (now: number) => {
 const progress = Math.min((now - start) / duration, 1);
 // Ease-out cubic
 const eased = 1 - Math.pow(1 - progress, 3);
 setAnimatedWidth(target * eased);
 if (progress < 1) requestAnimationFrame(tick);
 };

 const raf = requestAnimationFrame(tick);
 return () => cancelAnimationFrame(raf);
 }, [value]);

 return (
 <div className={clsx("w-full", showLabel && "flex items-center gap-3")}>
 {showLabel && label && (
 <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted min-w-[80px] shrink-0">
 {label}
 </span>
 )}
 <div className="flex-1 relative rounded-full overflow-hidden" style={{ height, backgroundColor: "rgba(255,255,255,0.06)" }}>
 {/* Shimmer overlay */}
 <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
 <div
 className="absolute inset-0"
 style={{
 background: `linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0.08) 55%, transparent 70%)`,
 animation: "shimmer-slide 3s ease-in-out infinite",
 backgroundSize: "200% 100%",
 }}
 />
 </div>
 {/* Bar fill */}
 <div
 ref={barRef}
 className="h-full rounded-full relative"
 style={{
 width: `${animatedWidth}%`,
 backgroundColor: color,
 transition: "width 0.3s ease",
 boxShadow: `0 0 12px ${color}40`,
 }}
 />
 </div>
 {showLabel && (
 <span className="font-mono text-[11px] text-ink-secondary min-w-[32px] text-right tabular-nums">
 {Math.round(animatedWidth)}%
 </span>
 )}
 </div>
 );
}
