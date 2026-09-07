// Drishti — typewriter text reveal | 2026-09-02
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface TypewriterTextProps {
 text: string;
 speed?: number; // ms per character, default 30
 startDelay?: number; // ms before first character, default 0
 cursor?: boolean;
 onComplete?: () => void;
 className?: string;
}

export function TypewriterText({
 text,
 speed = 30,
 startDelay = 0,
 cursor = true,
 onComplete,
 className = "",
}: TypewriterTextProps) {
 const [displayed, setDisplayed] = useState("");
 const indexRef = useRef(0);

 useEffect(() => {
 indexRef.current = 0;
 setDisplayed("");

 let timeout: ReturnType<typeof setTimeout> | null = null;

 const tick = () => {
 if (indexRef.current < text.length) {
 setDisplayed(text.slice(0, indexRef.current + 1));
 indexRef.current += 1;
 timeout = setTimeout(tick, speed);
 } else {
 onComplete?.();
 }
 };

 timeout = setTimeout(tick, startDelay);

 return () => {
 if (timeout) clearTimeout(timeout);
 };
 }, [text, speed, startDelay, onComplete]);

 return (
 <span className={clsx("inline-block whitespace-pre-wrap", className)}>
 {displayed}
 {cursor && (
 <span
 aria-hidden
 className="ml-[1px] inline-block h-[1em] w-[2px] -translate-y-[2px] animate-pulse bg-accent-500"
 style={{ animationDuration: "0.8s" }}
 />
 )}
 </span>
 );
}
