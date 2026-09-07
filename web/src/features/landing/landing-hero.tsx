import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Network, Zap, Activity, Cpu } from "lucide-react";

/* ─── Count-up hook (rAF, ease-out cubic) ─── */
function useCountUp(end: number, duration = 2200, start = false, precision = 0) {
 const [value, setValue] = useState(0);
 useEffect(() => {
 if (!start) return;
 const t0 = performance.now();
 let raf = 0;
 const tick = (now: number) => {
 const p = Math.min((now - t0) / duration, 1);
 const eased = 1 - Math.pow(1 - p, 3);
 setValue(eased * end);
 if (p < 1) raf = requestAnimationFrame(tick);
 };
 raf = requestAnimationFrame(tick);
 return () => cancelAnimationFrame(raf);
 }, [end, duration, start]);
 if (precision > 0) return value.toFixed(precision);
 if (end >= 1000) return Math.floor(value).toLocaleString();
 return String(Math.floor(value));
}

/* ─── Particle Network Canvas ─── */
function ParticleNetwork() {
 const canvasRef = useRef<HTMLCanvasElement>(null);
 const mouseRef = useRef({ x: -9999, y: -9999 });

 useEffect(() => {
 const canvas = canvasRef.current;
 if (!canvas) return;
 const ctx = canvas.getContext("2d");
 if (!ctx) return;

 type P = { x: number; y: number; vx: number; vy: number; s: number; a: number };
 const particles: P[] = Array.from({ length: 50 }, () => ({
 x: Math.random() * canvas.offsetWidth,
 y: Math.random() * canvas.offsetHeight,
 vx: (Math.random() - 0.5) * 0.28,
 vy: (Math.random() - 0.5) * 0.28,
 s: Math.random() * 1.1 + 0.4,
 a: Math.random() * 0.18 + 0.06,
 }));

 const ON_MOVE = 130;
 const MOUSE_R = 150;

 const onMove = (e: MouseEvent) => {
 const r = canvas.getBoundingClientRect();
 mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
 };
 const onLeave = () => (mouseRef.current = { x: -9999, y: -9999 });
 canvas.addEventListener("mousemove", onMove, { passive: true });
 canvas.addEventListener("mouseleave", onLeave);

 const resize = () => {
 const dpr = window.devicePixelRatio || 1;
 canvas.width = canvas.offsetWidth * dpr;
 canvas.height = canvas.offsetHeight * dpr;
 ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 };
 resize();
 window.addEventListener("resize", resize);

 let raf = 0;
 const draw = () => {
 const w = canvas.offsetWidth;
 const h = canvas.offsetHeight;
 ctx.clearRect(0, 0, w, h);
 for (let i = 0; i < particles.length; i++) {
 const p = particles[i];
 p.x += p.vx; p.y += p.vy;
 if (p.x < 0 || p.x > w) p.vx *= -1;
 if (p.y < 0 || p.y > h) p.vy *= -1;

 const mdx = p.x - mouseRef.current.x;
 const mdy = p.y - mouseRef.current.y;
 const md = Math.sqrt(mdx * mdx + mdy * mdy);
 if (md < MOUSE_R && md > 0) {
 const f = (MOUSE_R - md) / MOUSE_R;
 p.x += (mdx / md) * f * 1.1;
 p.y += (mdy / md) * f * 1.1;
 }

 ctx.beginPath();
 ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
 ctx.fillStyle = `rgba(255, 94, 36, ${p.a})`;
 ctx.fill();

 for (let j = i + 1; j < particles.length; j++) {
 const o = particles[j];
 const dx = p.x - o.x, dy = p.y - o.y;
 const d = Math.sqrt(dx * dx + dy * dy);
 if (d < ON_MOVE) {
 ctx.beginPath();
 ctx.moveTo(p.x, p.y);
 ctx.lineTo(o.x, o.y);
 ctx.strokeStyle = `rgba(255, 94, 36, ${(1 - d / ON_MOVE) * 0.07})`;
 ctx.lineWidth = 0.5;
 ctx.stroke();
 }
 }
 if (md < MOUSE_R * 1.2) {
 ctx.beginPath();
 ctx.moveTo(p.x, p.y);
 ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
 ctx.strokeStyle = `rgba(56, 198, 244, ${(1 - md / (MOUSE_R * 1.2)) * 0.12})`;
 ctx.lineWidth = 0.4;
 ctx.stroke();
 }
 }
 raf = requestAnimationFrame(draw);
 };
 raf = requestAnimationFrame(draw);

 return () => {
 cancelAnimationFrame(raf);
 canvas.removeEventListener("mousemove", onMove);
 canvas.removeEventListener("mouseleave", onLeave);
 window.removeEventListener("resize", resize);
 };
 }, []);

 return (
 <canvas
 ref={canvasRef}
 aria-hidden="true"
 style={{
 position: "absolute", inset: 0, width: "100%", height: "100%",
 zIndex: 2, pointerEvents: "none",
 }}
 />
 );
}

/* ─── Stat Card with animated counter ─── */
interface StatDef {
 label: string; end: number; suffix: string; precision: number;
 sub: string; icon: React.ReactNode;
}
const STATS: StatDef[] = [
 { label: "PATHS ENUMERATED", end: 2_400_000, suffix: "+", precision: 0,
 sub: "Unique attack chains", icon: <Network size={15} /> },
 { label: "PATH RESOLUTION", end: 12, suffix: "ms", precision: 0,
 sub: "P95 latency", icon: <Zap size={15} /> },
 { label: "ACTIVE SENSORS", end: 847, suffix: "", precision: 0,
 sub: "Live telemetry nodes", icon: <Activity size={15} /> },
 { label: "UPTIME SLA", end: 99.97, suffix: "%", precision: 2,
 sub: "Platform availability", icon: <Cpu size={15} /> },
];

function StatCard({ stat, start }: { stat: StatDef; start: boolean }) {
 const display = useCountUp(stat.end, 2200, start, stat.precision);
 return (
 <div className="hero-stat-card">
 <div className="hero-stat-head">
 <span className="hero-stat-icon">{stat.icon}</span>
 <span className="hero-stat-label">{stat.label}</span>
 </div>
 <div className="hero-stat-value">
 {display}<span className="hero-stat-suffix">{stat.suffix}</span>
 </div>
 <div className="hero-stat-sub">{stat.sub}</div>
 <div className="hero-stat-bar"><span /></div>
 </div>
 );
}

/* ─── Headline: 3 lines, word-by-word reveal ─── */
const HEADLINE_LINES = [
 { delay: 0.10 },
 { delay: 0.42 },
 { delay: 0.72 },
];
const HEADLINE_WORDS = [
 ["Map", "every", "attack", "path."],
 ["Price", "every", "risk."],
 ["Defend", "every", "asset."],
];
const PRIMARY_WORDS = new Set(["Map", "Price", "Defend"]);

/* ─── Landing Hero ─── */
export function LandingHero() {
 const [headlineReady, setHeadlineReady] = useState(false);
 const [statsReady, setStatsReady] = useState(false);

 useEffect(() => {
 const t1 = setTimeout(() => setHeadlineReady(true), 60);
 const t2 = setTimeout(() => setStatsReady(true), 1150);
 return () => { clearTimeout(t1); clearTimeout(t2); };
 }, []);

 return (
 <section className="hero-premium">
 {/* ── Background ── */}
 <div className="hero-premium__bg" aria-hidden="true">
 <div className="hero-grid-pattern" />
 <div className="hero-radar">
 <div className="hero-radar__ring hero-radar__ring--1" />
 <div className="hero-radar__ring hero-radar__ring--2" />
 <div className="hero-radar__ring hero-radar__ring--3" />
 </div>
 <div className="hero-orb hero-orb--ember" />
 <div className="hero-orb hero-orb--cyan" />
 <div className="hero-orb hero-orb--violet" />
 </div>

 <ParticleNetwork />

 {/* ── Foreground ── */}
 <div className="hero-premium__content">
 {/* Status pill — live indicator */}
 <motion.div
 className="hero-pill"
 initial={{ opacity: 0, y: -14, scale: 0.95 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
 >
 <span className="hero-pill__dot" />
 <span>Defensive Attack-Path Intelligence</span>
 <span className="hero-pill__sep">|</span>
 <span className="hero-pill__accent">Zero Hallucination Guarantee</span>
 </motion.div>

 {/* Headline */}
 <h1 className="hero-headline" aria-label="Map every attack path. Price every risk. Defend every asset.">
 {HEADLINE_WORDS.map((line, lineIdx) => (
 <React.Fragment key={lineIdx}>
 {lineIdx > 0 && <br />}
 {line.map((word, wordIdx) => (
 <span
 key={`${lineIdx}-${wordIdx}`}
 className={`hero-word${headlineReady ? " hero-word--visible" : ""}${PRIMARY_WORDS.has(word) ? " hero-word--primary" : ""}`}
 style={{
 animationDelay: `${HEADLINE_LINES[lineIdx].delay + wordIdx * 0.075}s`,
 }}
 >
 {word}{" "}
 </span>
 ))}
 </React.Fragment>
 ))}
 </h1>

 {/* Subheadline */}
 <motion.p
 className="hero-subheadline"
 initial={{ opacity: 0, y: 14 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.7, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
 >
 Drishti enumerates every route from ingress to crown-jewel assets,
 assigns a dollar cost to each path, and synthesizes human-reviewed
 Ansible remediation — never executes.
 </motion.p>

 {/* CTA group */}
 <motion.div
 className="hero-cta"
 initial={{ opacity: 0, y: 14 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.7, delay: 1.10, ease: [0.16, 1, 0.3, 1] }}
 >
 <a href="#pipeline" className="hero-btn-primary">
 Launch Interactive Console
 <ArrowRight size={16} />
 </a>
 <a href="#features" className="hero-btn-secondary">
 Explore Threat Pipeline
 </a>
 </motion.div>

 {/* Stats strip */}
 <motion.div
 className="hero-stats"
 initial={{ opacity: 0, y: 22 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.85, delay: 1.30, ease: [0.16, 1, 0.3, 1] }}
 >
 {STATS.map((s) => (
 <StatCard key={s.label} stat={s} start={statsReady} />
 ))}
 </motion.div>
 </div>

 {/* Scroll indicator */}
 <motion.div
 className="hero-scroll-hint"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ delay: 1.7, duration: 0.7 }}
 >
 <span>Scroll</span>
 <motion.div
 className="hero-scroll-hint__chevron"
 animate={{ y: [0, 6, 0] }}
 transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
 >
 <ChevronDown size={14} />
 </motion.div>
 </motion.div>
 </section>
 );
}

export default LandingHero;
