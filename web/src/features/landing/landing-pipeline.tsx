import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
 Zap,
 Network,
 Cpu,
 DollarSign,
 Terminal,
 CheckCircle2,
 Server,
 Shield,
 Activity,
} from "lucide-react";

/* -------------------------------------------------------------
 Pipeline Stage Data
 ------------------------------------------------------------- */
interface PipelineStage {
 stage: string;
 label: string;
 icon: React.ReactNode;
 title: string;
 desc: string;
 accent: string;
 gradient: string;
 meta: string;
 visual: React.ReactNode;
}

const PIPELINE_STAGES: PipelineStage[] = [
 {
 stage: "STAGE 01",
 label: "DISCOVERY",
 icon: <Zap size={14} />,
 title: "LAN & Perimeter Ingestion",
 desc: "Edge agent performs non-intrusive ARP polling, passive DNS observation, and live LAN device detection across subnet ranges.",
 accent: "#ea580c",
 gradient: "linear-gradient(90deg, #ea580c, #f97316)",
 meta: "RFC1918 Private Gate",
 visual: (
 <div className="pipeline-card-visual-box">
 <div className="pipeline-visual-header">
 <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
 <div
 style={{
 width: 8,
 height: 8,
 borderRadius: "50%",
 background: "#4ade80",
 boxShadow: "0 0 8px #4ade80",
 }}
 />
 <span
 style={{
 color: "#fb923c",
 fontWeight: 700,
 letterSpacing: "0.05em",
 fontFamily: "var(--font-family-mono)",
 }}
 >
 SUBNET 192.168.1.0/24
 </span>
 </div>
 <span className="pipeline-pulse-tag">● 14 LIVE HOSTS</span>
 </div>
 <div className="pipeline-visual-list">
 <div className="pipeline-visual-row">
 <span
 style={{
 display: "flex",
 alignItems: "center",
 gap: "6px",
 color: "#e2e8f0",
 }}
 >
 <Server size={12} color="#38c6f4" />
 <span>192.168.1.1 (Gateway)</span>
 </span>
 <span className="pipeline-tag-cyan">PORT 22, 443</span>
 </div>
 <div className="pipeline-visual-row">
 <span
 style={{
 display: "flex",
 alignItems: "center",
 gap: "6px",
 color: "#e2e8f0",
 }}
 >
 <Server size={12} color="#fb7185" />
 <span>192.168.1.10 (Nginx DMZ)</span>
 </span>
 <span className="pipeline-tag-rose">CVE-2024-4321</span>
 </div>
 </div>
 </div>
 ),
 },
 {
 stage: "STAGE 02",
 label: "TOPOLOGY",
 icon: <Network size={14} />,
 title: "Directed Graph Construction",
 desc: "Translates isolated host scans into a unified mathematical attack topology with weighted edge traversal difficulties.",
 accent: "#38c6f4",
 gradient: "linear-gradient(90deg, #38c6f4, #0284c7)",
 meta: "NetworkX DiGraph",
 visual: (
 <div
 className="pipeline-card-visual-box"
 style={{ background: "#0c0f14" }}
 >
 <div className="pipeline-graph-pipeline">
 <div
 className="pipeline-node-pill"
 style={{
 borderColor: "rgba(244,63,94,0.3)",
 background: "rgba(244,63,94,0.1)",
 }}
 >
 <div
 style={{
 fontSize: 9,
 color: "#fb7185",
 fontFamily: "var(--font-family-mono)",
 fontWeight: 700,
 }}
 >
 SOURCE
 </div>
 <span
 style={{
 color: "#ffffff",
 fontSize: 11,
 fontWeight: 700,
 fontFamily: "var(--font-family-mono)",
 }}
 >
 INTERNET
 </span>
 </div>
 <div className="pipeline-node-arrow">
 <div className="pipeline-arrow-line" />
 <span className="pipeline-arrow-label">HTTPS 443</span>
 </div>
 <div
 className="pipeline-node-pill"
 style={{
 borderColor: "rgba(56,198,244,0.3)",
 background: "rgba(56,198,244,0.1)",
 }}
 >
 <div
 style={{
 fontSize: 9,
 color: "#38c6f4",
 fontFamily: "var(--font-family-mono)",
 fontWeight: 700,
 }}
 >
 DMZ NODE
 </div>
 <span
 style={{
 color: "#ffffff",
 fontSize: 11,
 fontWeight: 700,
 fontFamily: "var(--font-family-mono)",
 }}
 >
 web-lb-01
 </span>
 </div>
 <div className="pipeline-node-arrow">
 <div className="pipeline-arrow-line" />
 <span className="pipeline-arrow-label">PORT 5432</span>
 </div>
 <div
 className="pipeline-node-pill"
 style={{
 borderColor: "rgba(234,88,12,0.5)",
 background: "rgba(234,88,12,0.15)",
 boxShadow: "0 0 12px rgba(234,88,12,0.3)",
 }}
 >
 <div
 style={{
 fontSize: 9,
 color: "#fb923c",
 fontFamily: "var(--font-family-mono)",
 fontWeight: 700,
 }}
 >
 👑 CROWN
 </div>
 <span
 style={{
 color: "#fed7aa",
 fontSize: 11,
 fontWeight: 700,
 fontFamily: "var(--font-family-mono)",
 }}
 >
 db-prod-01
 </span>
 </div>
 </div>
 </div>
 ),
 },
 {
 stage: "STAGE 03",
 label: "SOLVER",
 icon: <Cpu size={14} />,
 title: "Bounded Yen's Path Solver",
 desc: "Enumerates the top 5 shortest attack routes per crown jewel (bounded at max 6 hops), avoiding exponential traversal explosion.",
 accent: "#d97706",
 gradient: "linear-gradient(90deg, #d97706, #f59e0b)",
 meta: "Bounded Yen's K-Shortest",
 visual: (
 <div className="pipeline-card-visual-box">
 <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
 <div>
 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "center",
 fontSize: 11,
 fontFamily: "var(--font-family-mono)",
 marginBottom: 4,
 }}
 >
 <span
 style={{
 color: "#fb7185",
 fontWeight: 700,
 display: "flex",
 alignItems: "center",
 gap: 4,
 }}
 >
 <Shield size={11} /> #1 Primary Path (88.0%)
 </span>
 <span style={{ color: "#94a3b8" }}>3 Hops · CVSS 9.8</span>
 </div>
 <div
 style={{
 height: 6,
 width: "100%",
 background: "#1e293b",
 borderRadius: 999,
 overflow: "hidden",
 }}
 >
 <div
 style={{
 height: "100%",
 width: "88%",
 background: "linear-gradient(90deg, #fb7185, #f97316)",
 borderRadius: 999,
 }}
 />
 </div>
 </div>
 <div>
 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "center",
 fontSize: 11,
 fontFamily: "var(--font-family-mono)",
 marginBottom: 4,
 }}
 >
 <span
 style={{
 color: "#fb923c",
 fontWeight: 700,
 display: "flex",
 alignItems: "center",
 gap: 4,
 }}
 >
 <Activity size={11} /> #2 Lateral Path (41.0%)
 </span>
 <span style={{ color: "#94a3b8" }}>4 Hops · CVSS 7.5</span>
 </div>
 <div
 style={{
 height: 6,
 width: "100%",
 background: "#1e293b",
 borderRadius: 999,
 overflow: "hidden",
 }}
 >
 <div
 style={{
 height: "100%",
 width: "41%",
 background: "linear-gradient(90deg, #f97316, #fbbf24)",
 borderRadius: 999,
 }}
 />
 </div>
 </div>
 </div>
 </div>
 ),
 },
 {
 stage: "STAGE 04",
 label: "VALUATION",
 icon: <DollarSign size={14} />,
 title: "Deterministic $ Valuation",
 desc: "Applies mathematical risk pricing: Likelihood × Asset Value × Multiplier + Base Cost. Zero fabricated numbers.",
 accent: "#15803d",
 gradient: "linear-gradient(90deg, #15803d, #22c55e)",
 meta: "Deterministic ($ USD)",
 visual: (
 <div
 className="pipeline-card-visual-box"
 style={{
 background: "rgba(225, 29, 72, 0.06)",
 borderColor: "rgba(225, 29, 72, 0.2)",
 }}
 >
 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "center",
 }}
 >
 <div>
 <div
 style={{
 fontSize: 10,
 fontFamily: "var(--font-family-mono)",
 color: "#f43f5e",
 fontWeight: 700,
 letterSpacing: "0.08em",
 }}
 >
 CALCULATED EXPOSURE
 </div>
 <div
 style={{
 fontSize: 24,
 fontWeight: 800,
 color: "#f43f5e",
 fontFamily: "var(--font-family-mono)",
 lineHeight: 1.2,
 }}
 >
 $902,900
 </div>
 </div>
 <div
 style={{
 textAlign: "right",
 fontSize: 11,
 fontFamily: "var(--font-family-mono)",
 color: "#94a3b8",
 borderLeft: "1px solid rgba(255,255,255,0.1)",
 paddingLeft: 12,
 }}
 >
 <div style={{ color: "#e2e8f0", fontWeight: 600 }}>
 0.88 × $500K DB
 </div>
 <div style={{ color: "#64748b" }}>+ $462.9K Blast</div>
 </div>
 </div>
 </div>
 ),
 },
 {
 stage: "STAGE 05",
 label: "REMEDIATION",
 icon: <Terminal size={14} />,
 title: "Defensive Playbook Synthesis",
 desc: "Synthesizes contextual Ansible, Shell, and AWS CLI remediations with strict output-side offensive marker screening.",
 accent: "#7c3aed",
 gradient: "linear-gradient(90deg, #7c3aed, #a855f7)",
 meta: "NVIDIA NIM Guardrails",
 visual: (
 <div className="pipeline-card-visual-box">
 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "center",
 borderBottom: "1px solid rgba(255,255,255,0.08)",
 paddingBottom: 6,
 marginBottom: 8,
 }}
 >
 <span
 style={{
 display: "flex",
 alignItems: "center",
 gap: 6,
 color: "#4ade80",
 fontWeight: 700,
 fontSize: 11,
 fontFamily: "var(--font-family-mono)",
 }}
 >
 <CheckCircle2 size={12} /> PLAYBOOK VERIFIED
 </span>
 <span
 style={{
 fontSize: 10,
 fontFamily: "var(--font-family-mono)",
 color: "#94a3b8",
 }}
 >
 ansible-playbook
 </span>
 </div>
 <div
 style={{
 fontFamily: "var(--font-family-mono)",
 fontSize: 11,
 color: "#cbd5e1",
 lineHeight: 1.5,
 }}
 >
 <span style={{ color: "#c084fc" }}>
 - name:
 </span>{" "}
 Patch CVE & Harden DMZ
 <br />
 <span style={{ color: "#38bdf8" }}>
 ansible.builtin.iptables:
 </span>{" "}
 drop
 </div>
 </div>
 ),
 },
];

/* -------------------------------------------------------------
 Scroll-Driven Horizontal Pipeline
 ------------------------------------------------------------- */
export function LandingPipeline() {
 const containerRef = useRef<HTMLDivElement>(null);
 const { scrollYProgress } = useScroll({
 target: containerRef,
 offset: ["start start", "end end"],
 });

 const x = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);
 const progressPercent = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

 return (
 <div id="pipeline" ref={containerRef} className="pipeline-scroll-section">
 <div className="pipeline-sticky">
 <div
 className="pipeline-header-wrap"
 style={{ marginBottom: "2rem", paddingTop: "0.5rem" }}
 >
 <div
 style={{
 display: "flex",
 justifyContent: "space-between",
 alignItems: "flex-end",
 flexWrap: "wrap",
 gap: "1.25rem",
 }}
 >
 <div>
 <div className="pipeline-section-tag" style={{ marginBottom: "0.4rem" }}>
 Continuous Defensive Engine
 </div>
 <h2
 style={{
 fontSize: "clamp(2rem, 3.2vw, 2.75rem)",
 fontWeight: 800,
 color: "#171916",
 margin: 0,
 letterSpacing: "-0.03em",
 }}
 >
 End-to-End Threat Pipeline
 </h2>
 </div>

 {/* Scroll-Linked Progress Pill */}
 <div
 style={{
 display: "flex",
 alignItems: "center",
 gap: "0.85rem",
 background: "#ffffff",
 padding: "0.6rem 1.35rem",
 borderRadius: "var(--radius-pill)",
 border: "1px solid rgba(23, 25, 22, 0.12)",
 boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
 }}
 >
 <span
 style={{
 fontSize: "0.75rem",
 fontFamily: "var(--font-family-primary)",
 color: "#555951",
 fontWeight: 700,
 letterSpacing: "0.05em",
 textTransform: "uppercase",
 }}
 >
 Pipeline Progress
 </span>
 <div
 style={{
 width: "90px",
 height: "6px",
 background: "#eae5dc",
 borderRadius: "999px",
 overflow: "hidden",
 }}
 >
 <motion.div
 style={{
 width: progressPercent,
 height: "100%",
 background: "var(--color-accent)",
 }}
 />
 </div>
 </div>
 </div>
 </div>

 {/* Horizontally Scrubbed Track */}
 <motion.div style={{ x }} className="pipeline-track">
 {PIPELINE_STAGES.map((stage) => (
 <motion.div
 key={stage.stage}
 whileHover={{ y: -8, scale: 1.01 }}
 transition={{ duration: 0.25 }}
 className="pipeline-card"
 >
 <div
 className="pipeline-card-accent-line"
 style={{ background: stage.gradient }}
 />
 <div>
 <div className="pipeline-card-top-meta">
 <span
 className="pipeline-stage-chip"
 style={{
 color: stage.accent,
 background: `${stage.accent}15`,
 borderColor: `${stage.accent}35`,
 }}
 >
 {stage.icon} {stage.stage} // {stage.label}
 </span>
 <span className="pipeline-meta-badge">{stage.meta}</span>
 </div>
 <h3 className="pipeline-card-heading">{stage.title}</h3>
 <p className="pipeline-card-body">{stage.desc}</p>
 </div>
 {stage.visual}
 </motion.div>
 ))}
 </motion.div>
 </div>
 </div>
 );
}
