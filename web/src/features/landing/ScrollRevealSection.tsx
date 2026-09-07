// Drishti — ScrollReveal wrapper with curated reveal patterns
// Wraps a section element so it receives the `is-visible` class when scrolled into view.
// Accepts a `pattern` prop for different reveal animations:
// "fade" | "signal" | "pulse" | "stream" | "glitch" | "scale" | "tilt"
import { useScrollReveal, type RevealPattern } from "../../hooks/useScrollReveal";

interface Props {
 children: React.ReactNode;
 className?: string;
 once?: boolean;
 rootMargin?: string;
 pattern?: RevealPattern;
 streamSide?: "left" | "right"; // for stream pattern
}

export function ScrollRevealSection({
 children,
 className = "",
 once = true,
 rootMargin,
 pattern = "fade",
 streamSide = "left",
}: Props) {
 const { ref, className: visibleClass } = useScrollReveal({ once, rootMargin, pattern });

 const streamClass = pattern === "stream" ? `reveal-stream-${streamSide}` : "";
 const classes = [className, visibleClass, streamClass].filter(Boolean).join(" ");

 return (
 <div ref={ref} className={classes}>
 {children}
 </div>
 );
}
