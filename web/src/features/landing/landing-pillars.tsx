import React, { useCallback } from "react";
import { motion } from "framer-motion";
import {
 Network,
 Layers,
 DollarSign,
 Shield,
 Eye,
 Lock,
} from "lucide-react";
import { ScrollRevealSection } from "./ScrollRevealSection";
import { useMouseTilt } from "../../hooks/useMouseTilt";

/* -------------------------------------------------------------
 Pillar Card with Premium Tilt + Scroll Reveal
 ------------------------------------------------------------- */
interface PillarProps {
 icon: React.ReactNode;
 title: string;
 body: string;
 accent: string;
 index: number;
}

function PillarCard({ icon, title, body, accent, index }: PillarProps) {
 const { elementRef, tilt, glareStyle } = useMouseTilt({ maxAngle: 8, scale: 1.02, glare: true });

 const handleMouseMove = useCallback(() => {
 if (elementRef.current && !elementRef.current.matches(":hover")) return;
 }, [elementRef]);

 return (
 <motion.div
 ref={elementRef}
 initial={{ opacity: 0, y: 50, scale: 0.96 }}
 whileInView={{ opacity: 1, y: 0, scale: 1 }}
 viewport={{ once: true, margin: "-40px" }}
 transition={{
 duration: 0.8,
 delay: index * 0.12,
 ease: [0.16, 1, 0.3, 1],
 }}
 style={{
 perspective: "1200px",
 transformStyle: "preserve-3d",
 }}
 onMouseMove={handleMouseMove}
 className="pillar-card-premium"
 >
 <motion.div
 style={{
 transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.x === 0 && tilt.y === 0 ? 1 : 1.02})`,
 transition: "transform 0.15s ease-out",
 }}
 className="pillar-card-inner"
 >
 {/* Gradient accent line at top */}
 <div
 className="pillar-accent-line-premium"
 style={{
 background: `linear-gradient(90deg, ${accent}, transparent 80%)`,
 }}
 />

 {/* Glare overlay */}
 <div
 className="pillar-glare"
 style={{
 background: `radial-gradient(circle at ${glareStyle.x} ${glareStyle.y}, rgba(255,255,255,${glareStyle.opacity}) 0%, transparent 50%)`,
 opacity: glareStyle.opacity > 0 ? 1 : 0,
 }}
 />

 <div className="pillar-card-body">
 {/* Icon in glowing container */}
 <div
 className="pillar-icon-wrap-premium"
 style={{
 background: `${accent}12`,
 borderColor: `${accent}30`,
 boxShadow: `0 0 24px ${accent}08`,
 }}
 >
 <div className="pillar-icon-inner-premium" style={{ color: accent }}>
 {icon}
 </div>
 </div>

 {/* Title */}
 <h3 className="pillar-title-premium">
 {title}
 </h3>

 {/* Description */}
 <p className="pillar-desc-premium">{body}</p>
 </div>
 </motion.div>
 </motion.div>
 );
}

/* -------------------------------------------------------------
 Six Architectural Pillars Section
 ------------------------------------------------------------- */
const PILLARS = [
 {
 icon: <Network size={24} />,
 title: "Directed Graph Topology",
 body: "Constructs an in-memory NetworkX DiGraph capturing entry points, DMZs, firewalls, and internal trust relationships with weighted edge traversal models.",
 accent: "#38c6f4",
 },
 {
 icon: <Layers size={24} />,
 title: "Bounded Yen's Path Enumeration",
 body: "Enumerates up to 5 shortest paths per crown jewel (bounded at max 6 hops, top 25 globally), eliminating computational explosion.",
 accent: "#ea580c",
 },
 {
 icon: <DollarSign size={24} />,
 title: "Deterministic Impact ($ USD)",
 body: "Calculates real dollar risk using mathematical formulas based on asset value and breach base costs. AI never alters financial numbers.",
 accent: "#e11d48",
 },
 {
 icon: <Shield size={24} />,
 title: "Defensive-Only AI Guardrails",
 body: "Integrated with NVIDIA NIM (Llama 3.3 70B). Strict output-side marker scanning guarantees zero offensive exploit generation.",
 accent: "#7c3aed",
 },
 {
 icon: <Eye size={24} />,
 title: "Real-Time Telemetry Watch",
 body: "Edge agent detects LAN devices via ARP and flags MITRE ATT&CK threats (ARP spoofing, rogue hardware, risky ports).",
 accent: "#15803d",
 },
 {
 icon: <Lock size={24} />,
 title: "Zero-Latency Web Guard",
 body: "Manifest V3 Chrome extension enforces in-browser domain trust verdicts with a transparent two-part scoring algorithm.",
 accent: "#d97706",
 },
];

export function LandingPillars() {
 return (
 <ScrollRevealSection className="pillars-section-premium" pattern="tilt">
 <div className="pillars-header-premium">
 <motion.span
 className="pillars-tag-premium"
 initial={{ opacity: 0, y: 10 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-40px" }}
 transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
 >
 System Architecture
 </motion.span>
 <motion.h2
 className="pillars-title-premium"
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-40px" }}
 transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
 >
 Six Pillars of Defensive Intelligence
 </motion.h2>
 <motion.p
 className="pillars-desc-premium"
 initial={{ opacity: 0, y: 15 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-40px" }}
 transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
 >
 Built on mathematical rigor, graph theory, and cryptographically
 verified data boundaries.
 </motion.p>
 </div>

 <div className="pillars-grid-premium">
 {PILLARS.map((p, i) => (
 <PillarCard
 key={p.title}
 {...p}
 index={i}
 />
 ))}
 </div>
 </ScrollRevealSection>
 );
}
