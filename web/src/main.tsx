// Drishti v0.1 — React application entry point | 11-Jul-2026
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";

// Suppress the React DevTools download prompt in development.
// React checks for the global hook; stubbing it short-circuits the warning.
if (typeof window !== "undefined") {
 const g = window as unknown as Record<string, unknown>;
 if (!g.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
 g.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {};
 }
}

// Log unhandled promise rejections so they surface in the console with
// context rather than disappearing silently.
if (typeof window !== "undefined") {
 window.addEventListener("unhandledrejection", (event) => {
 console.error("[drishti] unhandled rejection:", event.reason);
 });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
 <React.StrictMode>
 <App />
 </React.StrictMode>,
);
