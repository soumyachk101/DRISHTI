// Drishti — premium stat card with animated counter | 2026-09-02
import { type ReactNode } from "react";
import { AnimatedCounter } from "./AnimatedCounter";
import clsx from "clsx";

interface PremiumStatCardProps {
 label: string;
 value: number;
 icon: ReactNode;
 trend?: "up" | "down" | "neutral";
 trendValue?: string;
 color?: string;
 className?: string;
}

const TREND_ICON: Record<string, ReactNode> = {
 up: (
 <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
 <path d="M6 9L2 5h8L6 9z" />
 </svg>
 ),
 down: (
 <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
 <path d="M6 3l4 4H2l4-4z" />
 </svg>
 ),
};

export function PremiumStatCard({
 label,
 value,
 icon,
 trend,
 trendValue,
 color = "#ff5e24",
 className = "",
}: PremiumStatCardProps) {
 const trendTone = trend === "up" ? "text-risk-safe" : trend === "down" ? "text-risk-critical" : "text-ink-muted";

 return (
 <div
 className={clsx(
 "group relative overflow-hidden rounded-lg border border-edge-subtle/60 bg-bg-surface/60 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1",
 className,
 )}
 style={{ boxShadow: `0 0 0 1px ${color}10, 0 4px 24px ${color}08` }}
 >
 {/* accent top rule */}
 <span
 aria-hidden
 className="absolute inset-x-0 top-0 h-px"
 style={{
 background: `linear-gradient(90deg, transparent, ${color}80, transparent)`,
 boxShadow: `0 1px 12px ${color}60`,
 }}
 />
 {/* icon glow */}
 <div
 className="mb-3 flex h-10 w-10 items-center justify-center rounded-md"
 style={{
 backgroundColor: `${color}12`,
 color,
 boxShadow: `0 0 20px ${color}25, 0 0 60px ${color}10`,
 }}
 >
 {icon}
 </div>
 {/* value */}
 <div className="font-mono text-display-md font-medium leading-none text-ink-primary tabular-nums">
 <AnimatedCounter value={value} format={(v) => Math.round(v).toLocaleString()} />
 </div>
 {/* label */}
 <div className="mt-1 text-caption text-ink-muted">{label}</div>
 {/* trend */}
 {trend && trendValue && (
 <div className={clsx("mt-2 flex items-center gap-1 text-micro font-medium", trendTone)}>
 {trend && TREND_ICON[trend]}
 <span>{trendValue}</span>
 </div>
 )}
 </div>
 );
}
