// Drishti — Premium Exposure Gauge (SVG animated ring)
import React from "react";
import { motion } from "framer-motion";

interface ExposureGaugeProps {
 value: number; // 0–100
 max?: number;
 label?: string;
 size?: number;
 strokeWidth?: number;
 color?: string;
}

export function ExposureGauge({
 value,
 max = 100,
 label = "Risk Score",
 size = 200,
 strokeWidth = 14,
 color = "#ff5e24",
}: ExposureGaugeProps) {
 const radius = (size - strokeWidth * 2) / 2;
 const circumference = 2 * Math.PI * radius;
 const center = size / 2;
 const pct = Math.min(value / max, 1);
 const strokeDashoffset = circumference * (1 - pct);

 return (
 <div className="exposure-gauge-wrap" style={{ width: size, height: size }}>
 <svg
 width={size}
 height={size}
 viewBox={`0 0 ${size} ${size}`}
 className="exposure-gauge-svg"
 >
 {/* Background ring */}
 <circle
 cx={center}
 cy={center}
 r={radius}
 fill="none"
 stroke="rgba(255,255,255,0.06)"
 strokeWidth={strokeWidth}
 strokeLinecap="round"
 />
 {/* Glow filter */}
 <defs>
 <filter id={`gauge-glow-${value}`} x="-40%" y="-40%" width="180%" height="180%">
 <feGaussianBlur stdDeviation="4" result="blur" />
 <feComposite in="SourceGraphic" in2="blur" operator="over" />
 </filter>
 </defs>
 {/* Foreground arc */}
 <motion.circle
 cx={center}
 cy={center}
 r={radius}
 fill="none"
 stroke={color}
 strokeWidth={strokeWidth}
 strokeLinecap="round"
 strokeDasharray={circumference}
 initial={{ strokeDashoffset: circumference }}
 animate={{ strokeDashoffset }}
 transition={{
 duration: 1.8,
 delay: 0.3,
 ease: [0.16, 1, 0.3, 1],
 }}
 filter={`url(#gauge-glow-${value})`}
 transform={`rotate(-90 ${center} ${center})`}
 style={{
 transformOrigin: "center",
 }}
 />
 {/* Tick marks */}
 {[0, 0.25, 0.5, 0.75, 1].map((tick, i) => {
 const angle = -90 + tick * 360;
 const rad = (angle * Math.PI) / 180;
 const inner = radius - strokeWidth / 2 - 4;
 const outer = radius - strokeWidth / 2 - 10;
 return (
 <line
 key={i}
 x1={center + inner * Math.cos(rad)}
 y1={center + inner * Math.sin(rad)}
 x2={center + outer * Math.cos(rad)}
 y2={center + outer * Math.sin(rad)}
 stroke="rgba(255,255,255,0.15)"
 strokeWidth="1.5"
 strokeLinecap="round"
 />
 );
 })}
 </svg>
 <div className="exposure-gauge-center" style={{ width: size, height: size }}>
 <motion.div
 initial={{ scale: 0.5, opacity: 0 }}
 animate={{ scale: 1, opacity: 1 }}
 transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
 className="exposure-gauge-value"
 >
 <motion.span
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ delay: 1, duration: 0.4 }}
 >
 {Math.round(pct * 100)}
 </motion.span>
 </motion.div>
 <div className="exposure-gauge-label">{label}</div>
 </div>
 </div>
 );
}
