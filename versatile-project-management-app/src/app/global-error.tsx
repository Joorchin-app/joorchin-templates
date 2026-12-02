"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

/** Only used when the root layout itself fails — must render its own <html>. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#f8fafc",
            textAlign: "center",
            padding: "24px",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#fef2f2",
              color: "#dc2626",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <AlertTriangle size={28} />
          </div>
          <h1 style={{ margin: 0, fontSize: 20, color: "#0f172a" }}>Something went wrong</h1>
          <p style={{ maxWidth: 420, color: "#475569", fontSize: 14, lineHeight: 1.6, marginTop: 8 }}>
            The app hit an unexpected error while starting up. Reload the page to try again.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: 24,
              height: 40,
              padding: "0 18px",
              borderRadius: 10,
              border: "none",
              background: "#4f46e5",
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <RotateCcw size={16} /> Try again
          </button>
          {error?.message && (
            <pre
              style={{
                maxWidth: 560,
                marginTop: 24,
                textAlign: "left",
                whiteSpace: "pre-wrap",
                background: "#0f172a",
                color: "#cbd5e1",
                padding: 12,
                borderRadius: 10,
                fontSize: 12,
              }}
            >
              {error.message}
            </pre>
          )}
        </div>
      </body>
    </html>
  );
}
