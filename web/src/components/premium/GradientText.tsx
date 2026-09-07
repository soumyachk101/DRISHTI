// Drishti — gradient text with optional shimmer | 2026-09-02
import { type ReactNode } from "react";

interface GradientTextProps {
 children: ReactNode;
 from?: string;
 to?: string;
 via?: string;
 animated?: boolean;
 className?: string;
 speed?: number; // ms, default 3000
}

export function GradientText({
 children,
 from = "#ff5e24",
 to = "#f59e42",
 via,
 animated = false,
 className = "",
 speed = 3000,
}: GradientTextProps) {
 const gradientStops = via ? `${from}, ${via}, ${to}` : `${from}, ${to}`;
 const backgroundImage = `linear-gradient(135deg, ${gradientStops})`;

 return (
 <span
 className={[
 "relative inline-block bg-clip-text text-transparent",
 animated ? `animate-gradient-shift` : "",
 className,
 ]
 .filter(Boolean)
 .join(" ")}
 style={
 animated
 ? {
 backgroundImage,
 backgroundSize: "200% 200%",
 animationDuration: `${speed}ms`,
 }
 : { backgroundImage }
 }
 >
 {children}
 {animated && (
 <span
 aria-hidden
 className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
 style={{ backgroundImage, backgroundSize: "200% 200%" }}
 >
 <span
 className="absolute inset-0"
 style={{
 background:
 "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.45) 45%, transparent 50%)",
 backgroundSize: "200% 100%",
 animation: `shimmer-sweep ${speed}ms ease-in-out infinite`,
 }}
 />
 </span>
 )}
 </span>
 );
}
