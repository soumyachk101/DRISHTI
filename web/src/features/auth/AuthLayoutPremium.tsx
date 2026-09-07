// Drishti v0.1 — premium auth layout with split screen | 02-Sep-2026
import { useMemo } from "react";
import type { ComponentType, ReactNode } from "react";
import {
 Activity,
 Database,
 Globe,
 Layers,
 Server,
 ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type AuthMode = "login" | "signup";

interface AuthLayoutPremiumProps {
 children: ReactNode;
 mode: AuthMode;
}

const PARTICLE_COUNT = 20;

function Particles() {
 const particles = useMemo(() => {
 return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
 id: i,
 left: `${Math.random() * 100}%`,
 delay: `${Math.random() * 8}s`,
 duration: `${6 + Math.random() * 6}s`,
 size: `${1 + Math.random() * 2}px`,
 opacity: 0.15 + Math.random() * 0.35,
 }));
 }, []);

 return (
 <div className="auth-particles" aria-hidden>
 {particles.map((p) => (
 <span
 key={p.id}
 className="auth-particle"
 style={{
 left: p.left,
 bottom: "-4px",
 animationDelay: p.delay,
 animationDuration: p.duration,
 width: p.size,
 height: p.size,
 opacity: p.opacity,
 }}
 />
 ))}
 </div>
 );
}

function PathRail() {
 return (
 <div className="auth-path-rail" aria-hidden>
 <RailNode icon={Globe} label="internet" sub="entry point" />
 <RailEdge />
 <RailNode icon={Server} label="web tier" sub="internet-facing" />
 <RailEdge />
 <RailNode icon={Layers} label="app tier" sub="lateral movement" />
 <RailEdge />
 <div className="auth-rail-shield">
 <ShieldCheck className="h-4 w-4" />
 <span>sign-in required</span>
 </div>
 <RailEdge />
 <RailNode icon={Database} label="crown jewel" sub="protected" />
 </div>
 );
}

function RailNode({
 icon: Icon,
 label,
 sub,
}: {
 icon: React.ComponentType<{ className?: string }>;
 label: string;
 sub: string;
}) {
 return (
 <div className="auth-rail-node">
 <span className="auth-rail-icon">
 <Icon className="h-4 w-4" />
 </span>
 <span className="auth-rail-label">{label}</span>
 <span className="auth-rail-sub">{sub}</span>
 </div>
 );
}

function RailEdge() {
 return <div className="auth-rail-edge" />;
}

export function AuthLayoutPremium({ children, mode }: AuthLayoutPremiumProps) {
 return (
 <div className="auth-premium-container">
 {/* Left: Brand Side */}
 <aside className="auth-brand-side">
 <Particles />

 <div className="auth-logo-wrap">
 <div className="auth-logo-glow" />
 <div className="auth-logo-icon">
 <Activity className="h-7 w-7 text-white" />
 </div>
 <div className="auth-logo-text">Drishti</div>
 </div>

 <div className="auth-tagline">
 <div className="auth-tagline-gradient">
 Every breach<br />
 is a path.
 </div>
 <p className="auth-tagline-sub">
 Drishti maps attack routes, prices risk in dollars, and drafts the defensive fix.
 </p>
 </div>

 <PathRail />
 </aside>

 {/* Right: Form Side */}
 <main className="auth-form-side">
 <div className="auth-form-card">
 {/* Mode transition wrapper */}
 <div className="auth-mode-transition">
 <AnimatePresence mode="wait" custom={mode}>
 <motion.div
 key={mode}
 custom={mode}
 initial={{ opacity: 0, x: mode === "signup" ? 20 : -20 }}
 animate={{ opacity: 1, x: 0 }}
 exit={{ opacity: 0, x: mode === "signup" ? -20 : 20 }}
 transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
 >
 {children}
 </motion.div>
 </AnimatePresence>
 </div>
 </div>
 </main>
 </div>
 );
}
