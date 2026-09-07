// Drishti v0.1 — user login page (premium) | 02-Sep-2026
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
 SocialLoginRow,
 ToggleSwitch,
} from "./auth-premium";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
 const { user, login } = useAuth();
 const navigate = useNavigate();
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
 const [error, setError] = useState<string | null>(null);
 const [busy, setBusy] = useState(false);
 const [success, setSuccess] = useState(false);
 const [remember, setRemember] = useState(false);

 if (user) return <Navigate to="/app" replace />;
 if (success) {
 return (
 <AuthLayoutPremium mode="login">
 <AuthSuccess
 title="Welcome back!"
 subtitle="Redirecting to your dashboard…"
 />
 </AuthLayoutPremium>
 );
 }

 const validate = (): boolean => {
 const errs: Record<string, string> = {};
 if (!email.trim()) {
 errs.email = "Email is required.";
 } else if (!EMAIL_RE.test(email)) {
 errs.email = "Enter a valid email address.";
 }
 if (!password) {
 errs.password = "Password is required.";
 } else if (password.length < 8) {
 errs.password = "At least 8 characters.";
 }
 setFieldErrors(errs);
 return Object.keys(errs).length === 0;
 };

 const submit = async (e: FormEvent) => {
 e.preventDefault();
 setError(null);
 if (!validate()) return;
 setBusy(true);
 try {
 await login(email, password);
 setSuccess(true);
 navigate("/app");
 } catch (err) {
 setError(
 err instanceof ApiError && err.status === 401
 ? "Invalid email or password."
 : "Couldn't sign in — is the server reachable?",
 );
 } finally {
 setBusy(false);
 }
 };

 return (
 <AuthLayoutPremium mode="login">
 <form onSubmit={submit} noValidate>
 {/* Social login */}
 <SocialLoginRow
 onGoogle={() => {
 setError("Google login is not configured yet.");
 }}
 onGitHub={() => {
 setError("GitHub login is not configured yet.");
 }}
 />

 <FloatingLabelInput
 label="Email address"
 type="email"
 autoComplete="email"
 autoFocus
 placeholder="you@company.com"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 error={fieldErrors.email}
 />

 <FloatingLabelInput
 label="Password"
 type="password"
 autoComplete="current-password"
 placeholder="••••••••"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 error={fieldErrors.password}
 />

 <ToggleSwitch label="Remember me" checked={remember} onChange={setRemember} />

 <AuthError message={error || ""} visible={!!error} />

 <PremiumButton type="submit" loading={busy}>
 Sign in
 </PremiumButton>
 </form>

 <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
 <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.35)" }}>
 New to Drishti?{" "}
 </span>
 <Link to="/signup" style={{ fontSize: "0.85rem", color: "#ff7245", fontWeight: 600, textDecoration: "none" }}>
 Create an account
 </Link>
 </div>
 </AuthLayoutPremium>
 );
}
