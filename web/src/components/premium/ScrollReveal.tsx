// Drishti — scroll-triggered reveal wrapper with stagger support | 2026-09-02
import {
 type ReactNode,
 useEffect,
 useRef,
 useState,
 useCallback,
 useMemo,
 Children,
 isValidElement,
 cloneElement,
} from "react";
import clsx from "clsx";

export interface ScrollRevealProps {
 children: ReactNode;
 direction?: "up" | "down" | "left" | "right" | "none";
 distance?: number; // px offset, default 30
 delay?: number; // container delay before first child appears (ms)
 threshold?: number; // 0-1, IntersectionObserver rootMargin ratio, default 0.1
 once?: boolean; // replay only once, default true
 /** stagger between each direct child (ms) */
 stagger?: number;
 className?: string;
}

type OffsetMap = {
 up: { y: number; x: number };
 down: { y: number; x: number };
 left: { y: number; x: number };
 right: { y: number; x: number };
 none: { y: number; x: number };
};

const OFFSETS: OffsetMap = {
 up: { y: 1, x: 0 },
 down: { y: -1, x: 0 },
 left: { y: 0, x: 1 },
 right: { y: 0, x: -1 },
 none: { y: 0, x: 0 },
};

const DEFAULT_CLASS: Record<string, string> = {
 up: "translate-y-8",
 down: "-translate-y-8",
 left: "translate-x-8",
 right: "-translate-x-8",
 none: "",
};

export function ScrollReveal({
 children,
 direction = "up",
 distance = 30,
 delay = 0,
 threshold = 0.1,
 once = true,
 stagger = 0,
 className = "",
}: ScrollRevealProps) {
 const containerRef = useRef<HTMLDivElement>(null);
 const [inView, setInView] = useState(false);
 const [childrenVisible, setChildrenVisible] = useState<boolean[]>([]);

 const offsets = OFFSETS[direction] ?? OFFSETS.up;

 useEffect(() => {
 const el = containerRef.current;
 if (!el) return;

 const observer = new IntersectionObserver(
 ([entry]) => {
 if (entry.isIntersecting) {
 // container-level delay
 if (delay > 0) {
 setTimeout(() => setInView(true), delay);
 } else {
 setInView(true);
 }
 if (once) observer.unobserve(el);
 } else if (!once) {
 setInView(false);
 }
 },
 { threshold },
 );

 observer.observe(el);
 return () => observer.disconnect();
 }, [threshold, once, delay]);

 // Stagger children visibility
 useEffect(() => {
 if (!inView || stagger <= 0) return;
 const count = Children.count(children);
 const timers: ReturnType<typeof setTimeout>[] = [];
 for (let i = 0; i < count; i++) {
 timers.push(
 setTimeout(() => {
 setChildrenVisible((prev) => {
 const next = [...prev];
 next[i] = true;
 return next;
 });
 }, delay + i * stagger),
 );
 }
 return () => timers.forEach(clearTimeout);
 }, [inView, stagger, children, delay]);

 const offsetStyle: React.CSSProperties = useMemo(
 () => ({
 "--reveal-y": `${offsets.y * distance}px`,
 "--reveal-x": `${offsets.x * distance}px`,
 }),
 [offsets, distance],
 );

 return (
 <div
 ref={containerRef}
 className={clsx("relative", className)}
 style={offsetStyle}
 >
 {Children.map(children, (child, i) => {
 if (!isValidElement(child)) return child;
 const isVisible = stagger > 0 ? childrenVisible[i] : inView;
 const index = i;

 return cloneElement(child, {
 ...child.props,
 className: clsx(
 child.props.className,
 "will-change-transform transition-all duration-500 ease-out",
 inView || isVisible
 ? "opacity-100 translate-x-[var(--reveal-x)] translate-y-[var(--reveal-y)]"
 : "opacity-0",
 ),
 style: {
 ...child.props.style,
 transitionDelay: stagger > 0 ? `${index * stagger}ms` : undefined,
 },
 });
 })}
 </div>
 );
}
