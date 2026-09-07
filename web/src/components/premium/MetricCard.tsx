// Drishti — metric card with mini sparkline | 2026-09-07
import { clsx } from "clsx";
import { Sparkline } from "./Sparkline";

export interface MetricCardProps {
 label: string;
 value: string | number;
 /** Optional trending data for the inline sparkline */
 sparkData?: number[];
 sparkColor?: string;
 /** Arrow + text trend */
 trend?: "up" | "down" | "neutral";
 trendValue?: string;
 /** Optional icon */
 icon?: React.ReactNode;
 accentColor?: string;
 className?: string;
}

export function MetricCard({
 label,
 value,
 sparkData,
 sparkColor = "#ff5e24",
 trend,
 trendValue,
 icon,
 accentColor = "#ff5e24",
 className = "",
}: MetricCardProps) {
 const trendTone =
 trend === "up" ? "text-risk-safe" : trend === "down" ? "text-risk-critical" : "text-ink-muted";

 return (
 <div
 className={clsx(
 "metric-card",
 className,
 )}
 style={{
 boxShadow: `0 0 0 1px ${accentColor}12, 0 4px 20px ${accentColor}08`,
 }}
 >
 {/* Top accent rule */}
 <span
 className="metric-card__rule"
 aria-hidden
 style={{
 background: `linear-gradient(90deg, ${accentColor}cc, transparent)`,
 boxShadow: `0 1px 12px ${accentColor}60`,
 }}
 />

 <div className="metric-card__body">
 {icon && (
 <div
 className="metric-card__icon"
 style={{
 background: `${accentColor}12`,
 color: accentColor,
 boxShadow: `0 0 20px ${accentColor}18`,
 }}
 >
 {icon}
 </div>
)}

 <div className="metric-card__value-group">
 <span
 className="metric-card__value"
 style={{ fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}
 >
 {typeof value === "number" ? value.toLocaleString() : value}
 </span>

 {trend && trendValue && (
 <span className={clsx("metric-card__trend", trendTone)}>
 {trend === "up" && (
 <svg className="metric-card__trend-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
 <path d="M6 9L2 5h8L6 9z" />
 </svg>
 )}
 {trend === "down" && (
 <svg className="metric-card__trend-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
 <path d="M6 3l4 4H2l4-4z" />
 </svg>
 )}
 <span>{trendValue}</span>
 </span>
 )}
 </div>

 {sparkData && sparkData.length > 1 && (
 <div className="metric-card__spark">
 <Sparkline
 data={sparkData}
 width={110}
 height={38}
 color={sparkColor}
 showDots
 />
 </div>
 )}
 </div>

 <div className="metric-card__label">{label}</div>
 </div>
);
}
