// Drishti v0.1 — first-run onboarding wizard (premium) | 02-Sep-2026
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Network, PlayCircle, TerminalSquare } from "lucide-react";
import { api } from "../../api/client";
import { useAuth } from "../../auth";
import { Button } from "../../components/Button";
import { CodeBlock } from "../../components/CodeBlock";
import { Card } from "../../components/primitives";
import { useToast } from "../../store/graphStore";
import type { AgentToken } from "../../api/types";
import { OnboardingPremium } from "./onboarding-premium";

const STEPS = [
 { key: "welcome" as const, title: "Get started", description: "Choose how you want to populate your workspace." },
 { key: "agent" as const, title: "Connect your network", description: "Run the edge agent to stream scan metadata into Drishti." },
];

export function Onboarding() {
 const { user } = useAuth();
 const qc = useQueryClient();
 const toast = useToast();
 const [step, setStep] = useState(0);

 const loadSample = useMutation({
 mutationFn: () => api.loadSample(),
 onSuccess: () => {
 qc.invalidateQueries();
 toast.show("Sample assessment loaded — risk model computed", "success");
 },
 onError: () => toast.show("Couldn't load the sample — retry", "error"),
 });

 const agentToken = useMutation({ mutationFn: () => api.agentToken() });

 const onNext = () => {
 if (step === 0 && loadSample.isPending) return;
 setStep((s) => s + 1);
 };

 const onBack = () => setStep((s) => Math.max(0, s - 1));

 if (step >= STEPS.length) {
 return (
 <div className="mx-auto max-w-2xl">
 <OnboardingPremium
 currentStep={STEPS.length}
 totalSteps={STEPS.length}
 onNext={() => {}}
 title="All set!"
 description="Your workspace is ready. Explore the dashboard to see attack paths and risk scores."
 >
 <div className="onboarding-quick-actions">
 <QuickAction
 icon={PlayCircle}
 label="Load sample data"
 hint="Try with demo assets"
 onClick={() => { loadSample.mutate(); }}
 />
 <QuickAction
 icon={Network}
 label="Connect network"
 hint="Run the edge agent"
 onClick={() => setStep(1)}
 />
 </div>
 </OnboardingPremium>
 </div>
 );
 }

 const current = STEPS[step];

 return (
 <div className="mx-auto max-w-2xl">
 <OnboardingPremium
 currentStep={step}
 totalSteps={STEPS.length}
 onNext={onNext}
 onBack={step > 0 ? onBack : undefined}
 title={current.title}
 description={current.description}
 >
 {step === 0 && (
 <div className="grid gap-4 sm:grid-cols-2">
 <Card className="onboarding-action-card">
 <div className="onboarding-action-icon">
 <PlayCircle className="h-5 w-5" />
 </div>
 <div>
 <div className="onboarding-action-title">Load a sample assessment</div>
 <p className="onboarding-action-desc">
 A realistic 10-asset retail network with live attack paths, blast radius,
 and dollar exposure — computed by the risk engine.
 </p>
 </div>
 <Button
 className="mt-auto"
 loading={loadSample.isPending}
 onClick={() => loadSample.mutate()}
 >
 Load sample
 </Button>
 </Card>

 <Card className="onboarding-action-card">
 <div className="onboarding-action-icon">
 <Network className="h-5 w-5" />
 </div>
 <div>
 <div className="onboarding-action-title">Connect your network</div>
 <p className="onboarding-action-desc">
 Generate an agent token and run the single-file edge agent on a host you own.
 </p>
 </div>
 <Button
 variant="ghost"
 className="mt-auto"
 loading={agentToken.isPending}
 onClick={() => agentToken.mutate()}
 >
 <TerminalSquare className="h-4 w-4" /> Generate agent token
 </Button>
 </Card>
 </div>
 )}

 {step === 1 && (
 <div>
 {agentToken.data ? (
 <AgentInstructions token={agentToken.data} />
 ) : agentToken.isError ? (
 <div className="text-sm text-risk-high">Couldn't generate a token — try again.</div>
 ) : (
 <p className="text-sm text-ink-secondary">
 Click "Generate agent token" to get your connection token.
 </p>
 )}
 </div>
 )}
 </OnboardingPremium>
 </div>
 );
}

function AgentInstructions({ token }: { token: AgentToken }) {
 const origin = window.location.origin;
 const command = [
 "python3 drishti_agent.py --once \\",
 ` --server ${origin} \\`,
 ` --token ${token.token} \\`,
 ` --org-slug ${token.org_slug}`,
 ].join("\n");
 return (
 <Card className="onboarding-agent-card">
 <div className="onboarding-step-title" style={{ marginBottom: "0.5rem" }}>
 Run the edge agent
 </div>
 <p className="onboarding-step-desc">
 This token is shown <strong>once</strong> — store it safely.
 Grab <code className="font-mono text-sm text-signal-orange">agent/drishti_agent.py</code> from the
 repo and run:
 </p>
 <CodeBlock code={command} />
 <p className="mt-3 text-sm text-ink-muted">
 The dashboard fills in as soon as the first snapshot is accepted. Generating a new
 token replaces this one.
 </p>
 </Card>
 );
}

function QuickAction({
 icon: Icon,
 label,
 hint,
 onClick,
}: {
 icon: React.ComponentType<{ className?: string }>;
 label: string;
 hint: string;
 onClick: () => void;
}) {
 return (
 <button
 type="button"
 onClick={onClick}
 className="onboarding-quick-action"
 >
 <div className="onboarding-quick-action-icon">
 <Icon className="h-4 w-4" />
 </div>
 <div>
 <div className="onboarding-quick-action-label">{label}</div>
 <div className="onboarding-quick-action-hint">{hint}</div>
 </div>
 </button>
 );
}
