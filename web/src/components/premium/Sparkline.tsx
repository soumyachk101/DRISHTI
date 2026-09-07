// Drishti — premium sparkline chart (animated SVG path) | 2026-09-07
import { useEffect, useId, useMemo, useRef, useState } from "react";

const REDUCE = typeof window !== "undefined"
 ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
 : false;

interface SparklineProps {
 data: number[];
 width?: number;
 height?: number;
 color?: string;
 fill?: string;
 strokeWidth?: number;
 showDots?: boolean;
 showArea?: boolean;
 className?: string;
}

/**
 * Compact area+line chart drawn in pure SVG. The path draws itself on mount via
 * stroke-dasharray animation, and the area fades in underneath. Reduced-motion
 * users get the final state immediately.
 */
export function Sparkline({
 data,
 width = 120,
 height = 36,
 color = "#ff5e24",
 fill,
 strokeWidth = 1.5,
 showDots = false,
 showArea = true,
 className = "",
}: SparklineProps) {
 const id = useId().replace(/:/g, "");
 const pathRef = useRef<SVGPathElement | null>(null);
 const [pathLen, setPathLen] = useState(0);
 const [drawProgress, setDrawProgress] = useState(REDUCE ? 1 : 0);

 const { path, area, points } = useMemo(() => {
 const safe = data.length > 0 ? data : [0];
 const lo = Math.min(...safe);
 const hi = Math.max(...safe);
 const range = hi - lo || 1;
 const stepX = safe.length > 1 ? width / (safe.length - 1) : 0;
 const pad = 4;
 const usable = height - pad * 2;
 const pts = safe.map((v, i) => {
 const x = i * stepX;
 const norm = (v - lo) / range;
 const y = pad + (1 - norm) * usable;
 return { x, y };
 });
 let p = `M ${pts[0].x} ${pts[0].y}`;
 for (let i = 1; i < pts.length; i++) {
 const prev = pts[i - 1];
 const curr = pts[i];
 const cx = (prev.x + curr.x) / 2;
 p += ` C ${prev.x} ${prev.y}, ${cx} ${prev.y}, ${cx} ${(prev.y + curr.y) / 2}`;
 p += ` C ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
 }
 const a = `${p} L ${pts[pts.length - 1].x} ${height} L ${pts[0].x} ${height} Z`;
 return { path: p, area: a, points: pts };
 }, [data, width, height]);

 useEffect(() => {
 if (pathRef.current) {
 setPathLen(pathRef.current.getTotalLength());
 }
 }, [path]);

 useEffect(() => {
 if (REDUCE) {
 setDrawProgress(1);
 return;
 }
 let raf = 0;
 const start = performance.now();
 const duration = 1200;
 const tick = (now: number) => {
 const t = Math.min((now - start) / duration, 1);
 const eased = 1 - Math.pow(1 - t, 3);
 setDrawProgress(eased);
 if (t < 1) raf = requestAnimationFrame(tick);
 };
 raf = requestAnimationFrame(tick);
 return () => cancelAnimationFrame(raf);
 }, [path]);

 const dashArray = pathLen || 1;
 const dashOffset = dashArray * (1 - drawProgress);
 const areaOpacity = drawProgress;
 const fillId = `spark-fill-${id}`;
 const fillColor = fill ?? `${color}20`;
 const lastPt = points[points.length - 1];

 return (
 <svg
 viewBox={`0 0 ${width} ${height}`}
 width={width}
 height={height}
 className={className}
 role="img"
 aria-label="Trend sparkline"
 preserveAspectRatio="none"
 >
 <defs>
 <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
 <stop offset="0%" stopColor={fillColor} stopOpacity="0.85" />
 <stop offset="100%" stopColor={fillColor} stopOpacity="0" />
 </linearGradient>
 </defs>

 {showArea && (
 <path
 d={area}
 fill={`url(#${fillId})`}
 opacity={areaOpacity}
 />
 )}

 <path
 ref={pathRef}
 d={path}
 fill="none"
 stroke={color}
 strokeWidth={strokeWidth}
 strokeLinecap="round"
 strokeLinejoin="round"
 strokeDasharray={dashArray}
 strokeDashoffset={dashOffset}
 style={{ filter: `drop-shadow(0 0 4px ${color}60)` }}
 />

 {showDots &&
 points.map((p, i) => (
 <circle
 key={i}
 cx={p.x}
 cy={p.y}
 r={i === points.length - 1 ? 2.2 : 1.2}
 fill={i === points.length - 1 ? color : `${color}80`}
 />
 ))}

 {!REDUCE && drawProgress > 0.95 && lastPt && (
 <circle cx={lastPt.x} cy={lastPt.y} r="2.5" fill={color}>
 <animate attributeName="r" values="2.5;4.5;2.5" dur="2s" repeatCount="indefinite" />
 <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
 </circle>
 )}
 </svg>
 );
}
