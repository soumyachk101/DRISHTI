// Drishti — Premium Live Stat Card with count-up + pulse ring
import React from "react";
import { motion } from "framer-motion";
import { useCountUp } from "../../hooks/useCountUp";

export interface LiveStatCardProps {
 label: string;
 value: number;
 suffix?: string;
 prefix?: string;
 accent?: string;
 icon?: React.ReactNode;
 trend?: "up" | "down" | "neutral";
 trendValue?: string;
 size?: "sm" | "md" | "lg";
 decimals?: number;
}

export function LiveStatCard({
 label,
 value,
 suffix = "",
 prefix = "",
 accent = "#ff5e24",
 icon,
 trend,
 trendValue,
 size = "md",
 decimals = 0,
}: LiveStatCardProps) {
 const { count, ref } = useCountUp(value, { duration: 1800, decimals });

 const sizeClasses = {
 sm: { val: "1.5rem", icon: 16, label: "0.7rem" },
 md: { val: "2.25rem", icon: 20, label: "0.8rem" },
 lg: { val: "3rem", icon: 24, label: "0.85rem" },
 };
 const s = sizeClasses[size];

 const trendColors = {
 up: "#ef4655",
 down: "#2ec27e",
 neutral: "#989ea4",
 };

 return (
 <motion.div
 ref={ref}
 className="live-stat-card"
 initial={{ opacity: 0, y: 20, scale: 0.95 }}
 whileInView={{ opacity: 1, y: 0, scale: 1 }}
 viewport={{ once: true }}
 transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
 whileHover={{ y: -4, scale: 1.02 }}
 style={{
 background: "rgba(255,255,255,0.03)",
 backdropFilter: "blur(20px)",
 border: "1px solid rgba(255,255,255,0.08)",
 borderRadius: "var(--radius-card, 16px)",
 padding: "1.5rem",
 position: "relative",
 overflow: "hidden",
 boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
 }}
 >
 {/* Top accent glow */}
 <div
 style={{
 position: "absolute",
 top: 0,
 left: 0,
 right: 0,
 height: 3,
 background: `linear-gradient(90deg, ${accent}, transparent)`,
 borderRadius: "16px 16px 0 0",
 }}
 />

 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "flex-start",
 marginBottom: "0.75rem",
 }}
 >
 <div
 style={{
 display: "flex",
 alignItems: "center",
 gap: "0.6rem",
 fontFamily: "var(--font-family-mono, 'JetBrains Mono', monospace)",
 fontSize: s.label,
 color: "#989ea4",
 fontWeight: 700,
 letterSpacing: "0.06em",
 textTransform: "uppercase",
 }}
 >
 {icon}
 {label}
 </div>
 <div
 className="live-stat-pulse-ring"
 style={{
 width: 8,
 height: 8,
 borderRadius: "50%",
 background: accent,
 boxShadow: `0 0 8px ${accent}88`,
 animation: "pulse-ring 2s ease-out infinite",
 }}
 />
 </div>

 <div
 style={{
 fontFamily: "var(--font-family-display, 'Space Grotesk', sans-serif)",
 fontSize: s.val,
 fontWeight: 800,
 color: "#ffffff",
 letterSpacing: "-0.03em",
 lineHeight: 1.1,
 marginBottom: trend ? "0.4rem" : 0,
 }}
 >
 {prefix}
 <motion.span
 key={count}
 initial={{ opacity: 0.6 }}
 animate={{ opacity: 1 }}
 className="live-stat-val-animated"
 style={{ color: accent }}
 >
 {decimals > 0 ? count.toFixed(decimals) : Math.round(count)}
 </motion.span>
 {suffix}
 </div>

 {trend && trendValue && (
 <div
 style={{
 display: "flex",
 alignItems: "center",
 gap: "0.35rem",
 fontSize: "0.75rem",
 fontWeight: 700,
 color: trendColors[trend],
 fontFamily: "var(--font-family-mono, 'JetBrains Mono', monospace)",
 }}
 >
 <span>{trend === "up" ? "▲" : trend === "down" ? "▼" : "─"}</span>
 <span>{trendValue}</span>
 </div>
 )}
 </motion.div>
 );
}
