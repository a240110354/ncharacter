"use client";

import { FormEvent, useState } from "react";

// Mirrors the server-side input cap of POST /api/llm (DEFAULT_MAX_INPUT_CHARS
// = 8000 in src/app/api/llm/route.ts, configurable there via the
// LLM_MAX_INPUT_CHARS env var). The exact server-side value stays on the
// server; this constant keeps the input box aligned with the documented
// default, and the server still enforces its own cap as the source of truth.
const MAX_INPUT_CHARS = 8000;

type ApiPayload = {
  text?: unknown;
  error?: unknown;
};

export default function LlmChat() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canSubmit =
    prompt.trim() !== "" && prompt.length <= MAX_INPUT_CHARS && !loading;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      let data: unknown = null;
      try {
        data = await res.json();
      } catch {
        // An unreadable body falls through to the status-based error below.
      }

      const payload: ApiPayload =
        typeof data === "object" && data !== null ? (data as ApiPayload) : {};

      if (!res.ok) {
        setError(
          typeof payload.error === "string"
            ? payload.error
            : `Request failed with status ${res.status}.`
        );
        return;
      }

      if (typeof payload.text !== "string" || payload.text === "") {
        setError("The server returned an empty or unexpected response.");
        return;
      }

      setResponse(payload.text);
    } catch {
      setError(
        "Network error: the request could not be completed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label htmlFor="llm-prompt">Your prompt</label>
      <textarea
        id="llm-prompt"
        name="prompt"
        rows={4}
        value={prompt}
        maxLength={MAX_INPUT_CHARS}
        disabled={loading}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Ask about pricing, features, or how to get started..."
        style={{
          width: "100%",
          display: "block",
          marginTop: "0.5rem",
          marginBottom: "0.5rem",
          padding: "0.5rem 0.75rem",
          borderRadius: "0.5rem",
          border: "1px solid var(--border)",
          background: "var(--background)",
          color: "var(--foreground)",
          font: "inherit",
          resize: "vertical",
        }}
      />
      <div className="muted" style={{ fontSize: "0.875rem" }}>
        {prompt.length} / {MAX_INPUT_CHARS} characters
      </div>
      <div style={{ marginTop: "0.75rem" }}>
        <button type="submit" className="button primary" disabled={!canSubmit}>
          {loading ? "Sending..." : "Send prompt"}
        </button>
      </div>
      {loading ? (
        <p
          className="muted"
          aria-live="polite"
          style={{ marginTop: "0.75rem" }}
        >
          Waiting for the assistant...
        </p>
      ) : null}
      {error ? (
        <p role="alert" style={{ color: "#dc2626", marginTop: "0.75rem" }}>
          {error}
        </p>
      ) : null}
      {response !== null ? (
        <div
          aria-live="polite"
          style={{ marginTop: "0.75rem", whiteSpace: "pre-wrap" }}
        >
          {response}
        </div>
      ) : null}
    </form>
  );
}
