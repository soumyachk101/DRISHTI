// Drishti — animated glow border wrapper | 2026-09-02
import { type ReactNode, useState, type CSSProperties } from "react";
import clsx from "clsx";

interface GlowBorderProps {
 children: ReactNode;
 color?: string;
 intensity?: "sm" | "md" | "lg";
 animated?: boolean;
 className?: string;
}

const INTENSITY_CLASS: Record<string, string> = {
 sm: "shadow-glow-accent",
 md: "shadow-glow-accent",
 lg: "shadow-glow-accent",
};

const INTENSITY_HOVER_CLASS: Record<string, string> = {
 sm: "hover:shadow-glow-accent",
 md: "hover:shadow-glow-accent",
 lg: "hover:shadow-glow-accent",
};

export function GlowBorder({
 children,
 color = "#ff5e24",
 intensity = "md",
 animated = false,
 className = "",
}: GlowBorderProps) {
 const [hovered, setHovered] = useState(false);

 const ringColor =
 intensity === "lg"
 ? color
 : intensity === "md"
 ? color
 : `${color}99`;

 const style: CSSProperties = {
 "--glow-color": color,
 borderColor: hovered ? ringColor : "transparent",
 };

 const animClass = animated ? "animate-border-glow" : "";

 return (
 <div
 className={clsx(
 "relative rounded-lg transition-all duration-300",
 INTENSITY_CLASS[intensity],
 hovered && INTENSITY_HOVER_CLASS[intensity],
 animClass,
 className,
 )}
 style={style}
 onMouseEnter={() => setHovered(true)}
 onMouseLeave={() => setHovered(false)}
 >
 {children}
 </div>
 );
}
