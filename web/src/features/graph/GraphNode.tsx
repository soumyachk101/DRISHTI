// Drishti v0.1 — custom React Flow graph node | 11-Jul-2026
import clsx from "clsx";
import {
 Database,
 Globe,
 HardDrive,
 Laptop,
 Monitor,
 Router,
 Server,
 ShieldAlert,
 ShieldCheck,
 Smartphone,
 Cpu,
} from "lucide-react";
import { motion } from "framer-motion";
import { memo } from "react";
import { Handle, Position } from "reactflow";
import type { GraphNodeData } from "../../api/types";
import { RISK_HEX, money, riskBucket } from "../../lib/format";

const ICONS: Record<string, typeof Server> = {
 database: Database,
 webapp: Globe,
 server: Server,
 workstation: Monitor,
 firewall: ShieldCheck,
 router: Router,
 iot: Cpu,
 cloud: HardDrive,
};

const SEV_HEX: Record<string, string> = {
 critical: RISK_HEX.critical,
 high: RISK_HEX.high,
 medium: RISK_HEX.medium,
 low: RISK_HEX.safe,
};

const SEV_GLOW_CLS: Record<string, string> = {
 critical: "node-glow-critical",
 high: "node-glow-high",
 medium: "node-glow-medium",
 low: "node-glow-safe",
};

const THREAT_LABEL: Record<string, string> = {
 arp_spoof: "ARP SPOOF",
 rogue_device: "ROGUE",
 risky_service: "EXPOSED",
 malicious_domain: "C2",
};

export interface RfNodeData extends GraphNodeData {
 selected: boolean;
 inBlast: boolean;
 dimmed: boolean;
 onSelect: (id: string) => void;
 nodeId: string;
}

function ThreatBadge({ data }: { data: RfNodeData }) {
 if (!data.threat) return null;
 const hex = SEV_HEX[data.threat_severity ?? "medium"] ?? RISK_HEX.medium;
 return (
 <span
 title={`${data.threat_title ?? ""}${data.mitre ? " · " + data.mitre : ""}`}
 className="absolute -right-1 -top-2 z-10 rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide"
 style={{ background: hex, color: "#0b0e13" }}
 >
 {THREAT_LABEL[data.threat_kind ?? ""] ?? "THREAT"}
 </span>
 );
}

export const GraphNode = memo(function GraphNode({ data }: { data: RfNodeData }) {
 if (data.asset_type === "cloud" && (data.label === "INTERNET" || data.label.startsWith("GATEWAY") || data.label.startsWith("UPLINK"))) {
 return <InternetNode data={data} />;
 }
 if (data.is_device) return <DeviceNode data={data} />;

 const Icon = ICONS[data.asset_type] ?? Server;
 const isThreat = !!data.threat;
 const isSafe = !isThreat && !data.inBlast && data.open_findings === 0 && !data.selected;
 const hex = data.threat ? SEV_HEX[data.threat_severity ?? "medium"] : RISK_HEX[riskBucket(data.risk_score)];

 const glowClass = data.threat
 ? SEV_GLOW_CLS[data.threat_severity ?? "medium"]
 : data.selected
 ? "graph-node-selected-ring"
 : "";

 return (
 <motion.div
 role="button"
 tabIndex={0}
 onClick={() => data.onSelect(data.nodeId)}
 onKeyDown={(e) => {
 if (e.key === "Enter" || e.key === " ") {
 e.preventDefault();
 data.onSelect(data.nodeId);
 }
 }}
 initial={{ opacity: 0, scale: 0.6 }}
 animate={{ opacity: data.dimmed ? 0.35 : 1, scale: 1 }}
 whileHover={{ scale: data.dimmed ? 1 : 1.03, transition: { duration: 0.2, ease: "easeOut" } }}
 whileTap={{ scale: data.dimmed ? 1 : 0.97 }}
 transition={{ opacity: { duration: 0.3 }, scale: { type: "spring", stiffness: 400, damping: 25 } }}
 className={clsx(
 "relative w-[172px] cursor-pointer rounded-node border bg-surface-2 px-3 py-2.5",
 "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500",
 data.selected && "ring-2 ring-accent-500",
 glowClass,
 !data.threat && !data.inBlast && !data.selected && data.open_findings > 0 && "animate-pulse border-risk-critical shadow-accent-glow",
 )}
 style={{
 borderLeft: `3px solid ${data.inBlast && !data.selected ? RISK_HEX.critical : hex}`,
 boxShadow: data.selected
 ? `0 0 20px ${hex}55, 0 0 40px ${hex}22, inset 0 1px 0 rgba(255,255,255,0.04)`
 : isThreat
 ? `0 0 16px ${hex}44, 0 0 32px ${hex}15, 0 0 0 1px ${hex}22`
 : isSafe
 ? `0 0 8px ${RISK_HEX.safe}20, 0 0 20px ${RISK_HEX.safe}08`
 : `inset 0 1px 0 rgba(255,255,255,0.04), 0 2px 8px rgba(0,0,0,0.15)`,
 background: data.threat
 ? `linear-gradient(135deg, ${hex}0d, rgba(10,15,25,0.95))`
 : data.inBlast
 ? `linear-gradient(135deg, ${RISK_HEX.critical}0a, rgba(10,15,25,0.95))`
 : undefined,
 }}
 >
 {(data.selected || data.threat) && (
 <motion.div
 className="absolute inset-0 rounded-node pointer-events-none"
 animate={{
 boxShadow: data.selected
 ? [
 `0 0 12px ${hex}55, 0 0 24px ${hex}30`,
 `0 0 20px ${hex}77, 0 0 40px ${hex}40`,
 `0 0 12px ${hex}55, 0 0 24px ${hex}30`,
 ]
 : [
 `0 0 8px ${hex}44, 0 0 16px ${hex}20`,
 `0 0 14px ${hex}66, 0 0 28px ${hex}33`,
 `0 0 8px ${hex}44, 0 0 16px ${hex}20`,
 ],
 }}
 transition={{ duration: data.selected ? 2 : 1.5, repeat: Infinity, ease: "easeInOut" }}
 />
 )}
 <ThreatBadge data={data} />
 <Handle type="target" position={Position.Left} className="!bg-edge-strong !border-0" />
 <div className="flex items-center gap-2">
 <Icon className="h-4 w-4 shrink-0" style={{ color: hex }} />
 <div className="min-w-0 flex-1">
 <div className="truncate font-body text-[12px] font-semibold text-ink">
 {data.label}
 </div>
 {data.ip && (
 <div className="truncate font-mono text-[10px] text-ink-muted">
 {data.ip}
 </div>
 )}
 </div>
 {data.is_crown_jewel && (
 <span
 title="Crown jewel"
 className="h-2 w-2 shrink-0 rounded-full ring-2 ring-risk-critical"
 style={{ background: RISK_HEX.critical }}
 />
 )}
 </div>
 <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-ink-muted">
 <span>{money(data.business_value)}</span>
 <span className="flex items-center gap-2">
 {data.open_findings > 0 && (
 <span className="inline-flex items-center gap-1 text-risk-high font-medium">
 <span className="h-1.5 w-1.5 rounded-full bg-risk-high" />
 {data.open_findings}
 </span>
 )}
 <span style={{ color: hex }} className="font-semibold">{data.risk_score.toFixed(0)}</span>
 </span>
 </div>
 {data.internet_facing && (
 <span className="absolute -right-1 -top-1 rounded-full bg-accent-500 px-1 text-[9px] font-medium text-bg-inset">
 exposed
 </span>
 )}
 <Handle type="source" position={Position.Right} className="!bg-edge-strong !border-0" />
 </motion.div>
 );
});

function DeviceNode({ data }: { data: RfNodeData }) {
 const Icon = data.is_gateway ? Router : data.asset_type === "workstation" ? Laptop : Smartphone;
 const threatHex = data.threat ? SEV_HEX[data.threat_severity ?? "medium"] : null;
 const border = threatHex ?? (data.is_gateway ? RISK_HEX.medium : "#5b6b86");
 const isGateway = data.is_gateway;
 return (
 <motion.div
 role="button"
 tabIndex={0}
 onClick={() => data.onSelect(data.nodeId)}
 onKeyDown={(e) => {
 if (e.key === "Enter" || e.key === " ") {
 e.preventDefault();
 data.onSelect(data.nodeId);
 }
 }}
 initial={{ opacity: 0, scale: 0.6 }}
 animate={{ opacity: data.dimmed ? 0.35 : 1, scale: 1 }}
 whileHover={{ scale: data.dimmed ? 1 : 1.03, transition: { duration: 0.2, ease: "easeOut" } }}
 whileTap={{ scale: data.dimmed ? 1 : 0.97 }}
 transition={{ opacity: { duration: 0.3 }, scale: { type: "spring", stiffness: 400, damping: 25 } }}
 className={clsx(
 "relative w-[172px] cursor-pointer rounded-node border bg-surface-2 px-3 py-2.5",
 "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500",
 data.selected && "ring-2 ring-accent-500",
 data.threat && "animate-pulse",
 data.inBlast && !data.selected && "animate-blast-pulse border-risk-critical",
 data.dimmed ? "opacity-[0.35]" : "opacity-100",
 )}
 style={{
 borderColor: border,
 borderLeft: `3px solid ${border}`,
 boxShadow: isGateway
 ? `0 0 18px rgba(245,158,66,0.3), 0 0 36px rgba(245,158,66,0.12), inset 0 1px 0 rgba(255,255,255,0.04)`
 : data.threat
 ? `0 0 14px ${border}44, 0 0 28px ${border}15`
 : `inset 0 1px 0 rgba(255,255,255,0.04), 0 2px 8px rgba(0,0,0,0.15)`,
 }}
 >
 {isGateway && (
 <motion.div
 className="absolute inset-0 rounded-node pointer-events-none"
 animate={{
 boxShadow: [
 `0 0 12px rgba(245,158,66,0.25), 0 0 24px rgba(245,158,66,0.12)`,
 `0 0 22px rgba(245,158,66,0.4), 0 0 44px rgba(245,158,66,0.18)`,
 `0 0 12px rgba(245,158,66,0.25), 0 0 24px rgba(245,158,66,0.12)`,
 ],
 }}
 transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
 />
 )}
 <ThreatBadge data={data} />
 <Handle type="target" position={Position.Left} className="!bg-edge-strong !border-0" />
 <div className="flex items-center gap-2">
 {data.threat ? (
 <ShieldAlert className="h-4 w-4 shrink-0" style={{ color: border }} />
 ) : (
 <Icon className="h-4 w-4 shrink-0" style={{ color: border }} />
 )}
 <div className="min-w-0 flex-1">
 <div className="truncate font-mono text-[12px] font-semibold text-ink">
 {data.ip || data.label}
 </div>
 {data.ip && data.label !== data.ip && (
 <div className="truncate font-mono text-[10px] text-ink-muted">
 {data.label}
 </div>
 )}
 </div>
 {isGateway && (
 <span
 title="Default gateway — Mother WiFi router"
 className="shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider"
 style={{ background: `${RISK_HEX.medium}22`, color: RISK_HEX.medium, border: `1px solid ${RISK_HEX.medium}44` }}
 >
 GW
 </span>
 )}
 <span
 className={clsx("h-2 w-2 shrink-0 rounded-full", data.online ? "bg-risk-safe" : "bg-ink-muted")}
 title={data.online ? "online" : "offline"}
 />
 </div>
 <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-ink-muted">
 <span className="flex items-center gap-1.5">
 {isGateway && (
 <span className="rounded-sm px-1.5 py-0.5 text-[9px] font-medium"
 style={{ background: `${RISK_HEX.medium}15`, color: RISK_HEX.medium }}>
 Mother WiFi
 </span>
 )}
 {!isGateway && <span>{data.is_gateway ? "gateway" : "device"}</span>}
 </span>
 {data.mac && (
 <span className="truncate max-w-[80px]" title={data.mac}>{data.mac.slice(0, 8)}</span>
 )}
 </div>
 {isGateway && data.mac && (
 <div className="mt-1.5 rounded-sm border border-hairline bg-canvas/60 px-2 py-1 font-mono text-[9px] text-ink-muted">
 MAC: {data.mac}
 </div>
 )}
 <Handle type="source" position={Position.Right} className="!bg-edge-strong !border-0" />
 </motion.div>
 );
}

function InternetNode({ data }: { data: RfNodeData }) {
 const displayIp = data.ip;
 const isGateway = Boolean(displayIp || data.is_gateway);
 return (
 <motion.div
 role="button"
 tabIndex={0}
 onClick={() => data.onSelect(data.nodeId)}
 initial={{ opacity: 0, scale: 0.8 }}
 animate={{ opacity: data.dimmed ? 0.4 : 1, scale: 1 }}
 whileHover={{ scale: data.dimmed ? 1 : 1.02 }}
 transition={{ opacity: { duration: 0.3 }, scale: { type: "spring", stiffness: 300, damping: 20 } }}
 className={clsx(
 "relative flex flex-col gap-1 rounded-node border bg-surface-2 px-3 py-2.5 transition-all duration-200 cursor-pointer min-w-[155px]",
 "border-accent-500/60",
 )}
 style={{ borderLeft: `3px solid ${RISK_HEX.medium}` }}
 >
 <motion.div
 className="absolute inset-0 rounded-node pointer-events-none"
 animate={{
 boxShadow: [
 `0 0 10px rgba(245,158,66,0.2), 0 0 20px rgba(245,158,66,0.08)`,
 `0 0 18px rgba(245,158,66,0.35), 0 0 36px rgba(245,158,66,0.15)`,
 `0 0 10px rgba(245,158,66,0.2), 0 0 20px rgba(245,158,66,0.08)`,
 ],
 }}
 transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
 />
 <div className="flex items-center gap-2">
 {isGateway ? (
 <Router className="h-4 w-4 text-accent-400 shrink-0" />
 ) : (
 <Globe className="h-4 w-4 text-accent-500 shrink-0" />
 )}
 <div className="min-w-0 flex-1">
 <div className="truncate font-mono text-[12px] font-bold text-ink">
 {displayIp || (data.label.startsWith("GATEWAY") ? data.label : "GATEWAY / UPLINK")}
 </div>
 </div>
 <span
 className="shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider"
 style={{ background: `${RISK_HEX.medium}22`, color: RISK_HEX.medium, border: `1px solid ${RISK_HEX.medium}44` }}
 >
 {displayIp ? "MOTHER GW" : "UPLINK"}
 </span>
 </div>
 <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
 <span>{displayIp ? "Mother Router" : "Internet Entry"}</span>
 {data.mac ? (
 <span className="text-[9px] text-ink-subtle">{data.mac.slice(0, 8)}</span>
 ) : (
 <span className="text-[9px] text-accent-400">WAN Hop</span>
 )}
 </div>
 <Handle type="source" position={Position.Right} className="!bg-accent-500 !border-0" />
 </motion.div>
 );
}
