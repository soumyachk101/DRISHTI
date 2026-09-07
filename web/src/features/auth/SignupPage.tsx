// Drishti v0.1 — user registration page (premium) | 02-Sep-2026
import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ApiError } from "../../api/client";
import { useAuth } from "../../auth";
import {
 AuthLayoutPremium,
 FloatingLabelInput,
 PremiumButton,
 AuthError,
 AuthSuccess,
 PasswordStrength,
 TermsCheckbox,
} from "./auth-premium";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupPage() {
 const { user, register } = useAuth();
 const navigate = useNavigate();
 const [form, setForm] = useState({ name: "", email: "", password: "", org_name: "" });
 const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
 const [error, setError] = useState<string | null>(null);
 const [busy, setBusy] = useState(false);
 const [success, setSuccess] = useState(false);
 const [terms, setTerms] = useState(false);

 if (user) return <Navigate to="/app" replace />;
 if (success) {
 return (
 <AuthLayoutPremium mode="signup">
 <AuthSuccess
 title="Account created!"
 subtitle="Setting up your workspace…"
 />
 </AuthLayoutPremium>
 );
 }

 const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
 setForm((f) => ({ ...f, [k]: e.target.value }));

 const validate = (): boolean => {
 const errs: Record<string, string> = {};
 if (!form.name.trim()) errs.name = "Your name is required.";
 if (!EMAIL_RE.test(form.email)) errs.email = "Enter a valid email address.";
 if (form.password.length < 8) errs.password = "At least 8 characters.";
 if (!form.org_name.trim()) errs.org_name = "Organization name is required.";
 setFieldErrors(errs);
 return Object.keys(errs).length === 0;
 };

 const submit = async (e: FormEvent) => {
 e.preventDefault();
 setError(null);
 if (!validate()) return;
 if (!terms) {
 setError("Please agree to the Terms of Service and Privacy Policy.");
 return;
 }
 setBusy(true);
 try {
 await register(form);
 setSuccess(true);
 navigate("/app");
 } catch (err) {
 setError(
 err instanceof ApiError && err.status === 409
 ? "An account with this email already exists — try signing in instead."
 : "Couldn't create the account — is the server reachable?",
 );
 } finally {
 setBusy(false);
 }
 };

 return (
 <AuthLayoutPremium mode="signup">
 <form onSubmit={submit} noValidate>
 <FloatingLabelInput
 label="Your name"
 autoComplete="name"
 autoFocus
 placeholder="Ada Lovelace"
 value={form.name}
 onChange={set("name")}
 error={fieldErrors.name}
 />

 <FloatingLabelInput
 label="Work email"
 type="email"
 autoComplete="email"
 placeholder="you@company.com"
 value={form.email}
 onChange={set("email")}
 error={fieldErrors.email}
 />

 <FloatingLabelInput
 label="Password"
 type="password"
 autoComplete="new-password"
 placeholder="••••••••"
 value={form.password}
 onChange={set("password")}
 error={fieldErrors.password}
 />

 {form.password.length > 0 && (
 <PasswordStrength value={form.password} />
 )}

 <FloatingLabelInput
 label="Organization name"
 placeholder="NewCo Security"
 value={form.org_name}
 onChange={set("org_name")}
 error={fieldErrors.org_name}
 />

 <TermsCheckbox checked={terms} onChange={setTerms} />

 <AuthError message={error || ""} visible={!!error} />

 <PremiumButton type="submit" loading={busy}>
 Create account
 </PremiumButton>
 </form>

 <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
 <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.35)" }}>
 Already have an account?{" "}
 </span>
 <Link to="/login" style={{ fontSize: "0.85rem", color: "#ff7245", fontWeight: 600, textDecoration: "none" }}>
 Sign in
 </Link>
 </div>
 </AuthLayoutPremium>
 );
}
