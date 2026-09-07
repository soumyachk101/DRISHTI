// Drishti — 3D tilt card with mouse-following glare | 2026-09-02
import {
 type ReactNode,
 useRef,
 useState,
 useCallback,
 useEffect,
} from "react";
import clsx from "clsx";

interface TiltCardProps {
 children: ReactNode;
 intensity?: number; // max rotation in degrees, default 8
 className?: string;
 glowColor?: string;
}

export function TiltCard({
 children,
 intensity = 8,
 className = "",
 glowColor = "rgba(255,94,36,0.08)",
}: TiltCardProps) {
 const ref = useRef<HTMLDivElement>(null);
 const [transform, setTransform] = useState("");
 const [glare, setGlare] = useState("");
 const rafRef = useRef(0);

 const handleMove = useCallback(
 (e: MouseEvent) => {
 if (!ref.current) return;
 cancelAnimationFrame(rafRef.current);

 rafRef.current = requestAnimationFrame(() => {
 const el = ref.current;
 if (!el) return;
 const rect = el.getBoundingClientRect();
 const x = (e.clientX - rect.left) / rect.width;
 const y = (e.clientY - rect.top) / rect.height;
 const rotateX = ((0.5 - y) * intensity).toFixed(2);
 const rotateY = ((x - 0.5) * intensity).toFixed(2);
 const glareX = (x * 100).toFixed(1);
 const glareY = (y * 100).toFixed(1);

 setTransform(
 `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
 );
 setGlare(
 `radial-gradient(circle at ${glareX}% ${glareY}%, ${glowColor}, transparent 60%)`,
 );
 });
 },
 [intensity, glowColor],
 );

 const handleLeave = useCallback(() => {
 cancelAnimationFrame(rafRef.current);
 setTransform("perspective(800px) rotateX(0deg) rotateY(0deg)");
 setGlare("none");
 }, []);

 useEffect(() => {
 const el = ref.current;
 if (!el) return;
 el.addEventListener("mousemove", handleMove);
 el.addEventListener("mouseleave", handleLeave);
 return () => {
 el.removeEventListener("mousemove", handleMove);
 el.removeEventListener("mouseleave", handleLeave);
 cancelAnimationFrame(rafRef.current);
 };
 }, [handleMove, handleLeave]);

 return (
 <div
 ref={ref}
 className={clsx("relative transition-transform duration-200 ease-out will-change-transform", className)}
 style={{ transform }}
 >
 <div
 className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200"
 style={{
 background: glare,
 opacity: glare === "none" ? 0 : 1,
 }}
 aria-hidden
 />
 {children}
 </div>
 );
}
