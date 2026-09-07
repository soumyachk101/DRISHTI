import { motion } from "framer-motion";
import type { SeverityBreakdown } from "../../api/types";

export interface SeverityBar {
 label: string;
 value: number; // 0–100
 color?: string;
 subtitle?: string;
}

interface AnimatedSeverityChartProps {
 data?: SeverityBar[];
 breakdown?: SeverityBreakdown;
 title?: string;
 height?: number;
}

const DEFAULT_COLORS = [
 "#ef4655", "#f0663c", "#f59e42", "#e5c453", "#2ec27e",
];

export function AnimatedSeverityChart({
 data,
 breakdown,
 title,
 height = 320,
}: AnimatedSeverityChartProps) {
 const chartData: SeverityBar[] = data || (breakdown ? [
   { label: "Critical", value: breakdown.critical, color: "#ef4655" },
   { label: "High", value: breakdown.high, color: "#f0663c" },
   { label: "Medium", value: breakdown.medium, color: "#f59e42" },
   { label: "Low", value: breakdown.low, color: "#2ec27e" },
 ] : []);

 const maxVal = Math.max(...chartData.map((d) => d.value), 1);

 return (
 <div className="severity-chart-wrap">
 {title && (
 <h3 className="severity-chart-title">{title}</h3>
 )}
 <div className="severity-chart-body" style={{ height }}>
 {chartData.map((bar, i) => {
 const widthPct = (bar.value / maxVal) * 100;
 const barColor = bar.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length];
 return (
 <motion.div
 key={bar.label}
 className="severity-chart-row"
 initial={{ opacity: 0, x: -20 }}
 whileInView={{ opacity: 1, x: 0 }}
 viewport={{ once: true }}
 transition={{
 duration: 0.5,
 delay: i * 0.08,
 ease: [0.16, 1, 0.3, 1],
 }}
 >
 <div className="severity-chart-row-header">
 <span className="severity-chart-row-label">{bar.label}</span>
 {bar.subtitle && (
 <span className="severity-chart-row-sub">{bar.subtitle}</span>
 )}
 </div>
 <div className="severity-chart-row-track">
 <motion.div
 className="severity-chart-row-fill"
 initial={{ width: 0 }}
 whileInView={{ width: `${widthPct}%` }}
 viewport={{ once: true }}
 transition={{
 duration: 1.2,
 delay: 0.2 + i * 0.08,
 ease: [0.16, 1, 0.3, 1],
 }}
 style={{ background: `linear-gradient(90deg, ${barColor}, ${barColor}cc)` }}
 >
 {/* Shimmer overlay */}
 <div className="severity-chart-row-shimmer" />
 </motion.div>
 <motion.span
 className="severity-chart-row-value"
 initial={{ opacity: 0 }}
 whileInView={{ opacity: 1 }}
 viewport={{ once: true }}
 transition={{ delay: 0.4 + i * 0.08, duration: 0.3 }}
 >
 {bar.value}
 </motion.span>
 </div>
 </motion.div>
 );
 })}
 </div>
 </div>
 );
}
