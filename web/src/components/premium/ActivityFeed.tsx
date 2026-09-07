// Drishti — live activity feed with pulse dot | 2026-09-07
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";

export interface ActivityItem {
 id: string;
 /** ISO timestamp or relative time string */
 time: string;
 title: string;
 detail?: string;
 severity?: "info" | "warning" | "critical";
}

const SEVERITY_CONFIG: Record<string, { color: string; bg: string; Icon: typeof AlertTriangle }> = {
 info: { color: "#38c6f4", bg: "rgba(56,198,244,0.08)", Icon: ShieldCheck },
 warning: { color: "#f59e42", bg: "rgba(245,158,66,0.08)", Icon: ShieldAlert },
 critical: { color: "#ef4655", bg: "rgba(239,70,85,0.08)", Icon: AlertTriangle },
};

interface ActivityFeedProps {
 /** Most recent entries first. */
 items: ActivityItem[];
 title?: string;
 className?: string;
}

function formatTime(iso: string): string {
 try {
 const d = new Date(iso);
 const now = Date.now();
 const diff = now - d.getTime();
 if (diff < 60_000) return "just now";
 if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
 return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
 } catch {
 return iso;
 }
}

export function ActivityFeed({ items, title = "Live feed", className = "" }: ActivityFeedProps) {
 const visible = items.slice(0, 8);

 return (
 <div className={`activity-feed ${className}`} role="log" aria-label={title}>
 {/* Header */}
 <div className="activity-feed__header">
 <div className="activity-feed__title-row">
 <span className="activity-feed__live-dot" />
 <h3 className="activity-feed__title">{title}</h3>
 </div>
 <span className="activity-feed__count">{items.length} event{items.length !== 1 ? "s" : ""}</span>
 </div>

 {/* Entries */}
 <div className="activity-feed__list">
 <AnimatePresence mode="popLayout">
 {visible.map((item, i) => {
 const sev = SEVERITY_CONFIG[item.severity ?? "info"];
 const Icon = sev.Icon;
 return (
 <motion.div
 key={item.id}
 initial={{ opacity: 0, x: -20, scale: 0.98 }}
 animate={{ opacity: 1, x: 0, scale: 1 }}
 exit={{ opacity: 0, x: 20, scale: 0.95 }}
 transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
 className="activity-feed__item"
 style={{
 borderLeft: `2px solid ${sev.color}40`,
 background: `${sev.bg}`,
 }}
 >
 {/* Dot */}
 <span className="activity-feed__dot" style={{ background: sev.color }}>
 <span
 className="activity-feed__dot-ping"
 style={{ background: sev.color }}
 aria-hidden
 />
 </span>

 <div className="activity-feed__content">
 <div className="activity-feed__row-top">
 <span className="activity-feed__title-text">{item.title}</span>
 <Icon className="activity-feed__icon" color={sev.color} size={13} />
 </div>
 {item.detail && <p className="activity-feed__detail">{item.detail}</p>}
 <time className="activity-feed__time">{formatTime(item.time)}</time>
 </div>
 </motion.div>
 );
 })}
 </AnimatePresence>

 {items.length === 0 && (
 <div className="activity-feed__empty">
 <ShieldCheck size={20} color="#2ec27e" />
 <p>No events yet.</p>
 </div>
 )}
 </div>
 </div>
 );
}
