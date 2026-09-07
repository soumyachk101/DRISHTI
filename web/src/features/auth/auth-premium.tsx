// Drishti v0.1 — premium auth shared components | 02-Sep-2026
import clsx from "clsx";
import "./auth-premium.css";
export { AuthLayoutPremium } from "./AuthLayoutPremium";
import {
 Eye,
 EyeOff,
 Loader2,
 AlertTriangle,
 CheckCircle2,
} from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { useState, useId } from "react";

/* ── Floating Label Input ──────────────────────────────── */
export function FloatingLabelInput({
 label,
 error,
 icon: Icon,
 type = "text",
 ...input
}: {
 label: string;
 error?: string;
 icon?: React.ComponentType<{ className?: string }>;
} & InputHTMLAttributes<HTMLInputElement>) {
 const id = useId();
 const [showPassword, setShowPassword] = useState(false);
 const isPassword = type === "password";
 const inputType = isPassword && showPassword ? "text" : type;
 const hasError = !!error;

 return (
 <div className="auth-input-group">
 <input
 {...input}
 id={id}
 type={inputType}
 placeholder=" "
 className={clsx(
 "auth-input",
 hasError && "auth-input-error",
 isPassword && "pr-10"
 )}
 aria-invalid={hasError || undefined}
 aria-describedby={hasError ? `${id}-err` : undefined}
 />
 {Icon && (
 <span className="auth-input-icon" aria-hidden>
 <Icon className="h-4 w-4" />
 </span>
 )}
 <label htmlFor={id} className="auth-input-label">
 {label}
 </label>
 {isPassword && (
 <button
 type="button"
 onClick={() => setShowPassword((s) => !s)}
 className="auth-password-toggle"
 aria-label={showPassword ? "Hide password" : "Show password"}
 >
 {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
 </button>
 )}
 {hasError && (
 <span id={`${id}-err`} className="text-xs text-risk-critical mt-1 block font-mono">
 {error}
 </span>
 )}
 </div>
 );
}

/* ── Premium Button ────────────────────────────────────── */
export function PremiumButton({
 loading = false,
 children,
 disabled,
 ...rest
}: {
 loading?: boolean;
 disabled?: boolean;
 children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
 return (
 <button
 {...rest}
 disabled={disabled || loading}
 className="auth-btn-primary"
 >
 {loading && <span className="auth-spinner" aria-hidden />}
 <span>{loading ? "Please wait…" : children}</span>
 </button>
 );
}

/* ── Error Message ─────────────────────────────────────── */
export function AuthError({
 message,
 visible,
}: {
 message: string;
 visible: boolean;
}) {
 return (
 <div className={`auth-error ${visible ? "auth-error--visible" : ""}`}>
 <div className="auth-error-inner">
 <AlertTriangle className="h-4 w-4 shrink-0" />
 <span>{message}</span>
 </div>
 </div>
 );
}

/* ── Success State ─────────────────────────────────────── */
export function AuthSuccess({
 title,
 subtitle,
}: {
 title: string;
 subtitle: string;
}) {
 return (
 <div className="auth-success">
 <div className="auth-success-check">
 <CheckCircle2 className="h-7 w-7" />
 </div>
 <div className="auth-success-title">{title}</div>
 <div className="auth-success-sub">{subtitle}</div>
 </div>
 );
}

/* ── Social Buttons ────────────────────────────────────── */
export function SocialLoginRow({ onGoogle, onGitHub }: { onGoogle?: () => void; onGitHub?: () => void }) {
 return (
 <>
 <div className="auth-social-row">
 <button type="button" onClick={onGoogle} className="auth-social-btn">
 <GoogleIcon />
 <span>Google</span>
 </button>
 <button type="button" onClick={onGitHub} className="auth-social-btn">
 <GitHubIcon />
 <span>GitHub</span>
 </button>
 </div>
 <div className="auth-divider">or</div>
 </>
 );
}

function GoogleIcon() {
 return (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
 <path d="M22.56 12.25c0-.82-.07-1.61-.2-2.37H12v4.49h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.21z" fill="#4285F4"/>
 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
 </svg>
 );
}

function GitHubIcon() {
 return (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
 <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.11.82-.26.82-.57v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0C17 5.92 18 6.24 18 6.24c.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .31.22.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
 </svg>
 );
}

/* ── Toggle Switch ─────────────────────────────────────── */
export function ToggleSwitch({
 label,
 checked,
 onChange,
}: {
 label: string;
 checked: boolean;
 onChange: (v: boolean) => void;
}) {
 return (
 <div className="auth-toggle-row">
 <span className="auth-toggle-label">{label}</span>
 <input
 type="checkbox"
 role="switch"
 checked={checked}
 onChange={(e) => onChange(e.target.checked)}
 className="auth-toggle-switch"
 />
 </div>
 );
}

/* ── Password Strength ─────────────────────────────────── */
const STRENGTH_LEVELS = [
 { label: "Weak", cls: "auth-strength-segment--weak" as const },
 { label: "Fair", cls: "auth-strength-segment--fair" as const },
 { label: "Good", cls: "auth-strength-segment--good" as const },
 { label: "Strong", cls: "auth-strength-segment--strong" as const },
];

export function PasswordStrength({ value }: { value: string }) {
 const score = computeStrength(value);
 const level = STRENGTH_LEVELS[Math.max(0, score - 1)];

 return (
 <div>
 <div className="auth-strength-bar">
 {STRENGTH_LEVELS.map((_, i) => (
 <span
 key={i}
 className={clsx(
 "auth-strength-segment",
 i < score && `auth-strength-segment--active ${level.cls}`
 )}
 />
 ))}
 </div>
 {value.length > 0 && (
 <div
 className="auth-strength-text"
 style={{ color: scoreColor(score) }}
 >
 {score === 0 ? "Too short" : `${level.label} password`}
 </div>
 )}
 </div>
 );
}

function computeStrength(pw: string): number {
 let score = 0;
 if (pw.length >= 8) score++;
 if (pw.length >= 12) score++;
 if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
 if (/\d/.test(pw)) score++;
 if (/[^A-Za-z0-9]/.test(pw)) score++;
 return Math.min(score, 4);
}

function scoreColor(score: number): string {
 const colors = ["#ef4655", "#ef4655", "#f59e42", "#e5c453", "#2ec27e"];
 return colors[score];
}

/* ── Terms Checkbox ────────────────────────────────────── */
export function TermsCheckbox({
 checked,
 onChange,
}: {
 checked: boolean;
 onChange: (v: boolean) => void;
}) {
 const id = useId();
 return (
 <div className="auth-terms-row">
 <input
 type="checkbox"
 checked={checked}
 onChange={(e) => onChange(e.target.checked)}
 className="auth-terms-checkbox"
 id={id}
 />
 <label htmlFor={id} className="auth-terms-text">
 I agree to the{" "}
 <a href="#" className="auth-terms-link" onClick={(e) => e.preventDefault()}>
 Terms of Service
 </a>{" "}
 and{" "}
 <a href="#" className="auth-terms-link" onClick={(e) => e.preventDefault()}>
 Privacy Policy
 </a>
 </label>
 </div>
 );
}

/* ── Auth Footer ───────────────────────────────────────── */
export function AuthFooter({
 text,
 linkText,
 linkTo,
}: {
 text: string;
 linkText: string;
 linkTo: string;
}) {
 return (
 <div className="auth-footer">
 {text}{" "}
 <a href={linkTo} className="auth-footer-link">
 {linkText}
 </a>
 </div>
 );
}
