// Drishti v0.1 — premium overlay controls for the attack map | 11-Jul-2026
import { Crosshair, Trash2, Layers, X, AlertTriangle, Shield } from "lucide-react";
import { motion } from "framer-motion";

interface AttackMapPremiumControlsProps {
 demoActive: boolean;
 demoPending: boolean;
 clearDemoPending: boolean;
 topPathsOnly: boolean;
 selectedNodeId: string | null;
 onRunDemo: () => void;
 onClearDemo: () => void;
 onToggleTopPaths: () => void;
}

export function AttackMapPremiumControls({
 demoActive,
 demoPending,
 clearDemoPending,
 topPathsOnly,
 selectedNodeId,
 onRunDemo,
 onClearDemo,
 onToggleTopPaths,
}: AttackMapPremiumControlsProps) {
 return (
 <div className="pointer-events-none absolute right-4 top-4 flex flex-col items-end gap-3 z-20">
 {/* Demo Attack Button */}
 <motion.button
 whileHover={{ scale: 1.02 }}
 whileTap={{ scale: 0.97 }}
 onClick={demoActive ? onClearDemo : onRunDemo}
 disabled={demoActive ? clearDemoPending : demoPending}
 title={demoActive ? "Clear the demo attack" : "Inject a live demo intrusion"}
 className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-small font-medium transition-all duration-300 ${
 demoActive
 ? "border border-risk-critical/50 bg-risk-critical/15 text-risk-critical backdrop-blur-xl hover:bg-risk-critical/25 shadow-[0_0_20px_rgba(225,29,72,0.15)]"
 : "border border-edge-strong bg-bg-surface/90 text-ink-secondary backdrop-blur-xl hover:border-risk-critical/50 hover:text-risk-critical shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
 }`}
 >
 {demoActive ? (
 <>
 <motion.span
 animate={{ scale: [1, 1.2, 1] }}
 transition={{ duration: 1.5, repeat: Infinity }}
 className="inline-block"
 >
 <AlertTriangle className="h-3.5 w-3.5" />
 </motion.span>
 Clear demo attack
 </>
 ) : (
 <>
 <Crosshair className="h-3.5 w-3.5" />
 Run attack demo
 </>
 )}
 {demoPending && <span className="ml-1 h-3 w-3 animate-spin rounded-full border border-current border-t-transparent opacity-70" />}
 </motion.button>

 {/* Top Paths Toggle */}
 <motion.button
 whileHover={{ scale: 1.02 }}
 whileTap={{ scale: 0.97 }}
 onClick={onToggleTopPaths}
 className={`pointer-events-auto flex items-center gap-2.5 rounded-lg border px-3.5 py-2 text-small backdrop-blur-xl transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.2)] ${
 topPathsOnly
 ? "border-accent-500/50 bg-accent-500/15 text-accent-400 shadow-[0_0_20px_rgba(234,88,12,0.1)]"
 : "border-edge-subtle bg-bg-surface/90 text-ink-secondary hover:text-ink-primary hover:border-edge-strong"
 }`}
 >
 <Layers className="h-3.5 w-3.5" />
 <span className="font-medium">{topPathsOnly ? "Top paths only" : "Show top paths"}</span>
 {/* Animated toggle indicator */}
 <div className={`relative h-4 w-7 rounded-full transition-all duration-300 ${topPathsOnly ? "bg-accent-500/40" : "bg-white/10"}`}>
 <motion.div
 className="absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm"
 animate={{ left: topPathsOnly ? 14 : 2 }}
 transition={{ type: "spring", stiffness: 500, damping: 30 }}
 />
 </div>
 </motion.button>

 {/* Selection hint */}
 {selectedNodeId && (
 <motion.div
 initial={{ opacity: 0, y: -5 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -5 }}
 className="pointer-events-auto flex items-center gap-2 rounded-lg border border-edge-subtle bg-bg-surface/90 px-3.5 py-2 text-small text-ink-muted backdrop-blur-xl shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
 >
 <Shield className="h-3 w-3" />
 Press <kbd className="mx-1 rounded border border-edge-subtle bg-surface-2 px-1.5 py-0.5 font-mono text-ink-secondary text-[10px]">Esc</kbd> or click canvas to clear
 </motion.div>
 )}
 </div>
 );
}
