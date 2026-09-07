// Drishti — Intersection observer hook for scroll-reveal animations
// Supports curated reveal patterns: signal-decode, threat-pulse, data-stream, glitch
import { useEffect, useRef, useState } from "react";

export type RevealPattern =
 | "fade" // plain fade-up (default)
 | "signal" // blur-in (terminal decoding)
 | "pulse" // radial expansion revealing content
 | "stream" // alternate side slide
 | "glitch" // micro-jitter settle
 | "scale" // scale-up with blur
 | "tilt"; // rotate in 3D

interface UseScrollRevealOptions {
 threshold?: number;
 rootMargin?: string;
 once?: boolean;
 pattern?: RevealPattern;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
 const { threshold = 0.18, rootMargin = "0px 0px -60px 0px", once = true, pattern = "fade" } = options;
 const ref = useRef<HTMLDivElement>(null);
 const [isVisible, setIsVisible] = useState(false);

 useEffect(() => {
 const el = ref.current;
 if (!el) return;
 if (typeof IntersectionObserver === "undefined") {
 setIsVisible(true);
 return;
 }

 const observer = new IntersectionObserver(
 ([entry]) => {
 if (entry.isIntersecting) {
 setIsVisible(true);
 if (once) observer.disconnect();
 } else if (!once) {
 setIsVisible(false);
 }
 },
 { threshold, rootMargin }
 );

 observer.observe(el);
 return () => observer.disconnect();
 }, [threshold, rootMargin, once]);

 const className = isVisible ? `reveal-${pattern} is-visible` : `reveal-${pattern}`;
 return { ref, isVisible, className };
}
