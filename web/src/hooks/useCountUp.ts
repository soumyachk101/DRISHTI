// Drishti — Animated number counter hook
import { useEffect, useRef, useState } from "react";

interface UseCountUpOptions {
 duration?: number;
 startOnView?: boolean;
 decimals?: number;
}

export function useCountUp(target: number, options: UseCountUpOptions = {}) {
 const { duration = 1500, startOnView = true, decimals = 0 } = options;
 const [count, setCount] = useState(0);
 const ref = useRef<HTMLDivElement>(null);
 const hasAnimated = useRef(false);

 useEffect(() => {
 if (!startOnView || !ref.current) return;

 const observer = new IntersectionObserver(
 ([entry]) => {
 if (entry.isIntersecting && !hasAnimated.current) {
 hasAnimated.current = true;
 animateCount();
 observer.disconnect();
 }
 },
 { threshold: 0.3 }
 );

 observer.observe(ref.current);
 return () => observer.disconnect();
 }, [target, duration]);

 const animateCount = () => {
 const start = performance.now();
 const startVal = 0;

 const tick = (now: number) => {
 const elapsed = now - start;
 const progress = Math.min(elapsed / duration, 1);
 // Ease out cubic
 const eased = 1 - Math.pow(1 - progress, 3);
 const current = startVal + (target - startVal) * eased;
 setCount(current);

 if (progress < 1) {
 requestAnimationFrame(tick);
 } else {
 setCount(target);
 }
 };

 requestAnimationFrame(tick);
 };

 return { count, ref };
}
