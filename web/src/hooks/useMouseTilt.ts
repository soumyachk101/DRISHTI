// Drishti — 3D mouse tilt hook for pillar cards and premium elements
import { useEffect, useRef, useState, type RefObject } from "react";

interface TiltState {
 x: number;
 y: number;
}

interface UseMouseTiltOptions {
 maxAngle?: number;
 perspective?: number;
 scale?: number;
 speed?: number;
 glare?: boolean;
}

interface UseMouseTiltReturn {
 elementRef: RefObject<HTMLDivElement>;
 tilt: TiltState;
 glareStyle: { opacity: number; x: string; y: string };
 resetTilt: () => void;
}

export function useMouseTilt(options: UseMouseTiltOptions = {}): UseMouseTiltReturn {
 const {
 maxAngle = 6,
 perspective = 1000,
 scale = 1.02,
 speed = 400,
 glare = true,
 } = options;

 const elementRef = useRef<HTMLDivElement>(null);
 const [tilt, setTilt] = useState<TiltState>({ x: 0, y: 0 });
 const [glareStyle, setGlareStyle] = useState({ opacity: 0, x: "50%", y: "50%" });
 const rafRef = useRef<number>(0);
 const boundsRef = useRef<DOMRect | null>(null);

 const handleMouseMove = (e: MouseEvent) => {
 if (rafRef.current) cancelAnimationFrame(rafRef.current);

 rafRef.current = requestAnimationFrame(() => {
 const el = elementRef.current;
 if (!el) return;

 if (!boundsRef.current) {
 boundsRef.current = el.getBoundingClientRect();
 }

 const rect = boundsRef.current;
 const centerX = rect.left + rect.width / 2;
 const centerY = rect.top + rect.height / 2;

 const mouseX = e.clientX - centerX;
 const mouseY = e.clientY - centerY;

 const percentX = mouseX / (rect.width / 2);
 const percentY = mouseY / (rect.height / 2);

 const rotateY = percentX * maxAngle;
 const rotateX = -percentY * maxAngle;

 setTilt({ x: rotateX, y: rotateY });

 if (glare) {
 const glareX = 50 + percentX * 25;
 const glareY = 50 + percentY * 25;
 setGlareStyle({
 opacity: Math.min(Math.abs(percentX) + Math.abs(percentY), 1) * 0.12,
 x: `${glareX}%`,
 y: `${glareY}%`,
 });
 }
 });
 };

 const handleMouseLeave = () => {
 if (rafRef.current) cancelAnimationFrame(rafRef.current);
 setTilt({ x: 0, y: 0 });
 setGlareStyle({ opacity: 0, x: "50%", y: "50%" });
 boundsRef.current = null;
 };

 const resetTilt = () => {
 setTilt({ x: 0, y: 0 });
 setGlareStyle({ opacity: 0, x: "50%", y: "50%" });
 boundsRef.current = null;
 };

 useEffect(() => {
 const el = elementRef.current;
 if (!el) return;

 el.addEventListener("mousemove", handleMouseMove, { passive: true });
 el.addEventListener("mouseleave", handleMouseLeave);

 // Recalculate bounds on resize
 const handleResize = () => {
 boundsRef.current = null;
 };
 window.addEventListener("resize", handleResize);

 return () => {
 el.removeEventListener("mousemove", handleMouseMove);
 el.removeEventListener("mouseleave", handleMouseLeave);
 window.removeEventListener("resize", handleResize);
 if (rafRef.current) cancelAnimationFrame(rafRef.current);
 };
 }, [maxAngle, glare]);

 return {
 elementRef,
 tilt,
 glareStyle,
 resetTilt,
 };
}
