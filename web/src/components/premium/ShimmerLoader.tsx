// Drishti — shimmer skeleton loader | 2026-09-02
import clsx from "clsx";

interface ShimmerLoaderProps {
 className?: string;
 width?: number | string;
 height?: number | string;
 rounded?: number | string;
}

export function ShimmerLoader({
 className = "",
 width = "100%",
 height = 16,
 rounded = 6,
}: ShimmerLoaderProps) {
 return (
 <div
 className={clsx("relative overflow-hidden bg-hairline-soft/60", className)}
 style={{
 width,
 height,
 borderRadius: typeof rounded === "number" ? `${rounded}px` : rounded,
 }}
 >
 {/* shimmer sweep */}
 <div
 aria-hidden
 className="pointer-events-none absolute inset-0"
 style={{
 background:
 "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.55) 55%, transparent 65%)",
 backgroundSize: "200% 100%",
 animation: "shimmer-sweep 2s linear infinite",
 }}
 />
 </div>
 );
}
