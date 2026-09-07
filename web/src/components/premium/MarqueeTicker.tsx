// Drishti — seamless marquee ticker | 2026-09-02
import { useRef, useEffect, useState, type ReactNode } from "react";
import clsx from "clsx";

interface MarqueeTickerProps {
 items: ReactNode[];
 speed?: number; // px/s, default 50
 pauseOnHover?: boolean; // default true
 className?: string;
}

export function MarqueeTicker({
 items,
 speed = 50,
 pauseOnHover = true,
 className = "",
}: MarqueeTickerProps) {
 const trackRef = useRef<HTMLDivElement>(null);
 const [duration, setDuration] = useState(0);

 useEffect(() => {
 const track = trackRef.current;
 if (!track) return;
 // measure single set width then set animation duration
 const measure = () => {
 const w = track.scrollWidth / 2;
 setDuration(w / speed);
 };
 measure();
 window.addEventListener("resize", measure);
 return () => window.removeEventListener("resize", measure);
 }, [speed]);

 const renderItems = (key: string) => (
 <span key={key} className="mx-6 inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-body-sm text-ink-secondary">
 {items.map((item, i) => (
 <span key={`${key}-${i}`}>{item}</span>
 ))}
 </span>
 );

 return (
 <div
 className={clsx(
 "relative w-full overflow-hidden",
 pauseOnHover && "group",
 className,
 )}
 >
 <div
 ref={trackRef}
 className="flex whitespace-nowrap"
 style={{
 animationName: "marquee-scroll",
 animationTimingFunction: "linear",
 animationIterationCount: "infinite",
 animationDuration: `${duration}s`,
 animationPlayState: pauseOnHover ? undefined : "running",
 }}
 onMouseEnter={() => {
 if (pauseOnHover && trackRef.current) {
 trackRef.current.style.animationPlayState = "paused";
 }
 }}
 onMouseLeave={() => {
 if (pauseOnHover && trackRef.current) {
 trackRef.current.style.animationPlayState = "running";
 }
 }}
 >
 {renderItems("a")}
 {renderItems("b")}
 </div>
 </div>
 );
}
