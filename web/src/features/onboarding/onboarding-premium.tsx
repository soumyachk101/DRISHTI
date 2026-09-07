// Drishti v0.1 — premium onboarding step component | 02-Sep-2026
import { motion, AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import clsx from "clsx";

interface OnboardingPremiumProps {
 currentStep: number;
 totalSteps: number;
 onNext: () => void;
 onBack?: () => void;
 title: string;
 description: string;
 children: ReactNode;
}

export function OnboardingPremium({
 currentStep,
 totalSteps,
 onNext,
 onBack,
 title,
 description,
 children,
}: OnboardingPremiumProps) {
 const progress = (currentStep / totalSteps) * 100;

 return (
 <div className="mx-auto max-w-2xl">
 {/* Progress Bar */}
 <div className="mb-8">
 <div className="flex items-center justify-between mb-3">
 {Array.from({ length: totalSteps }, (_, i) => (
 <div key={i} className="flex items-center gap-2">
 <div
 className={clsx(
 "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-500",
 i < currentStep
 ? "bg-accent-500 text-white"
 : i === currentStep
 ? "border-2 border-accent-500 text-accent-400"
 : "border border-hairline text-ink-muted"
 )}
 >
 {i < currentStep ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
 </div>
 {i < totalSteps - 1 && (
 <div className="hidden sm:block h-px w-8 sm:w-16 relative">
 <div className="absolute inset-0 bg-hairline" />
 <div
 className="absolute inset-y-0 left-0 bg-accent-500 transition-all duration-500"
 style={{ width: i < currentStep ? "100%" : "0%" }}
 />
 </div>
 )}
 </div>
 ))}
 </div>
 <div className="h-1.5 w-full rounded-full bg-hairline overflow-hidden">
 <motion.div
 className="h-full rounded-full bg-gradient-to-r from-accent-500 to-accent-400"
 initial={{ width: "0%" }}
 animate={{ width: `${progress}%` }}
 transition={{ duration: 0.5, ease: "easeOut" }}
 />
 </div>
 </div>

 {/* Step Card */}
 <AnimatePresence mode="wait">
 <motion.div
 key={currentStep}
 initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
 animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
 exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
 transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
 >
 <div className="relative overflow-hidden rounded-2xl border border-hairline bg-surface-1 shadow-light-edge p-6 sm:p-8">
 <span
 aria-hidden
 className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-400/60 to-transparent"
 />
 <h2 className="font-display text-h2 text-ink-primary mb-2">{title}</h2>
 <p className="text-body text-ink-secondary mb-6">{description}</p>

 {children}

 <div className="flex items-center justify-between mt-6 pt-4 border-t border-hairline">
 {onBack ? (
 <button
 type="button"
 onClick={onBack}
 className="px-4 py-2 rounded-lg text-body-sm font-medium text-ink-muted hover:text-ink hover:bg-cloud-mist transition-colors"
 >
 Back
 </button>
 ) : (
 <div />
 )}
 <button
 type="button"
 onClick={onNext}
 className="group flex items-center gap-2 px-6 py-2.5 rounded-xl bg-signal-orange text-white font-semibold text-sm transition-all hover:translate-y-[-1px] hover:shadow-[0_8px_25px_rgba(255,94,36,0.3)]"
 >
 Next
 <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
 </button>
 </div>
 </div>
 </motion.div>
 </AnimatePresence>
 </div>
 );
}
