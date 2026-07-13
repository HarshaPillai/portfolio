"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

const EMAIL = "harsha.pillai98@gmail.com";

function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1" />
      <path d="M3 8H2C1.45 8 1 7.55 1 7V2C1 1.45 1.45 1 2 1H7C7.55 1 8 1.45 8 2V3"
        stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomeGate() {
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [copied, setCopied]     = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.reload();
      } else {
        setError("Incorrect password. Try again.");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 24px",
    }}>
      <div style={{ maxWidth: 400, width: "100%" }}>
        <p style={{
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 10,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "#F35900",
          marginBottom: 16,
          margin: "0 0 16px",
        }}>
          Protected
        </p>

        <h2 style={{
          fontFamily: "var(--font-jakarta), system-ui, sans-serif",
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "#1a1a1a",
          margin: "0 0 12px",
        }}>
          Case Studies
        </h2>

        <p style={{
          fontFamily: "var(--font-jakarta), system-ui, sans-serif",
          fontSize: 15,
          color: "rgba(58,58,58,0.7)",
          lineHeight: 1.6,
          margin: "0 0 24px",
        }}>
          This page is protected. Enter the password to view.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => { setPassword(e.target.value); setError(""); }}
            autoFocus
            style={{
              width: "100%",
              padding: "10px 14px",
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: 14,
              border: "1px solid rgba(0,0,0,0.15)",
              borderRadius: 4,
              outline: "none",
              marginBottom: error ? 8 : 12,
              boxSizing: "border-box",
              color: "#1a1a1a",
              backgroundColor: "#fff",
            }}
          />

          {error && (
            <p style={{
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: 11,
              color: "#F35900",
              margin: "0 0 12px",
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "10px 20px",
              backgroundColor: "#1a1a1a",
              color: "#fff",
              fontFamily: "var(--font-jakarta), system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 500,
              border: "none",
              borderRadius: 4,
              cursor: loading ? "wait" : "pointer",
              marginBottom: 20,
            }}
          >
            {loading ? "Checking…" : "Submit"}
          </button>
        </form>

        <div style={{
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 10, letterSpacing: "0.02em",
          color: "rgba(58,58,58,0.5)", lineHeight: 1.7,
        }}>
          <div>Don&apos;t have the password?</div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 3 }}>
            <span style={{ color: "rgba(58,58,58,0.7)" }}>{EMAIL}</span>
            <button
              type="button"
              onClick={handleCopy}
              title={copied ? "Copied!" : "Copy email address"}
              style={{
                background: "none", border: "none", padding: 2,
                cursor: "pointer", display: "flex", alignItems: "center",
                color: copied ? "#3D9142" : "rgba(58,58,58,0.4)",
                transition: "color 0.15s",
                flexShrink: 0,
              }}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}