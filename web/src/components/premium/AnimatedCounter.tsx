// Drishti — animated counter with easeOutQuart easing | 2026-09-02
import {
 type ReactNode,
 useEffect,
 useRef,
 useState,
 useCallback,
} from "react";

interface AnimatedCounterProps {
 value: number;
 duration?: number; // ms, default 1200
 format?: (v: number) => string;
 prefix?: string;
 suffix?: string;
 className?: string;
}

const EASE_OUT_QUART = (t: number) => 1 - Math.pow(1 - t, 4);

export function AnimatedCounter({
 value,
 duration = 1200,
 format,
 prefix = "",
 suffix = "",
 className = "",
}: AnimatedCounterProps) {
 const [display, setDisplay] = useState(0);
 const rafRef = useRef<number>(0);
 const startRef = useRef<{ t0: number; from: number } | null>(null);
 const targetRef = useRef(value);
 targetRef.current = value;

 const tick = useCallback(
 (ts: number) => {
 if (startRef.current === null) {
 startRef.current = { t0: ts, from: 0 };
 }
 const { t0, from } = startRef.current;
 const elapsed = ts - t0;
 const progress = Math.min(elapsed / duration, 1);
 const eased = EASE_OUT_QUART(progress);
 const current = from + (targetRef.current - from) * eased;
 setDisplay(current);

 if (progress < 1) {
 rafRef.current = requestAnimationFrame(tick);
 } else {
 startRef.current = null;
 }
 },
 [duration],
 );

 useEffect(() => {
 // Reset when target value changes
 startRef.current = null;
 cancelAnimationFrame(rafRef.current);
 rafRef.current = requestAnimationFrame(tick);
 return () => cancelAnimationFrame(rafRef.current);
 }, [value, duration, tick]);

 const formatted = format
 ? format(display)
 : Math.round(display).toLocaleString();

 return (
 <span className={className} aria-live="polite">
 {prefix}
 {formatted}
 {suffix}
 </span>
 );
}
