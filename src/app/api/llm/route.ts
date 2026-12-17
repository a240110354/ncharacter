import { NextResponse } from "next/server";

import { callLlm, isApiKeyConfigured } from "../../../lib/llm";

// Keep the proxy (and the key) on the server only.
export const runtime = "nodejs";

// --- Limits: input length cap + basic in-memory rate limiting ---

const DEFAULT_MAX_INPUT_CHARS = 8000;
const DEFAULT_RATE_LIMIT_PER_MINUTE = 10;
const RATE_WINDOW_MS = 60_000;

const maxInputChars =
  Number.parseInt(process.env.LLM_MAX_INPUT_CHARS ?? "", 10) ||
  DEFAULT_MAX_INPUT_CHARS;
const rateLimitPerMinute =
  Number.parseInt(process.env.LLM_RATE_LIMIT ?? "", 10) ||
  DEFAULT_RATE_LIMIT_PER_MINUTE;

/** Fixed-window per-client counters. In-memory: resets on restart/deploy. */
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const firstIp = forwarded?.split(",")[0]?.trim();
  return firstIp || "unknown";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 5000) {
    // Light sweep so abandoned clients cannot grow the map unboundedly.
    // forEach instead of for...of: direct Map iteration fails type-check
    // under this project's TypeScript target (no downlevel iteration).
    rateBuckets.forEach((bucket, existingKey) => {
      if (bucket.resetAt <= now) rateBuckets.delete(existingKey);
    });
  }
  const bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > rateLimitPerMinute;
}

function jsonResponse(
  payload: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(payload, { status, headers: extraHeaders });
}

export async function POST(request: Request) {
  // 1. Basic in-memory rate limit per client.
  if (isRateLimited(clientKey(request))) {
    return jsonResponse(
      { error: "Too many requests. Please wait a minute and try again." },
      429,
      { "Retry-After": "60" }
    );
  }

  // 2. Parse a JSON body carrying a string `prompt`.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Request body must be valid JSON." }, 400);
  }
  const prompt =
    typeof body === "object" && body !== null
      ? (body as { prompt?: unknown }).prompt
      : undefined;
  if (typeof prompt !== "string" || prompt.trim() === "") {
    return jsonResponse(
      { error: "Body must be JSON with a non-empty string field 'prompt'." },
      400
    );
  }
  if (prompt.length > maxInputChars) {
    return jsonResponse(
      { error: `Prompt is too long: the limit is ${maxInputChars} characters.` },
      413
    );
  }

  // 3. Clear failure (no key material) when the owner's env key is unset.
  if (!isApiKeyConfigured()) {
    return jsonResponse(
      {
        error:
          "LLM_API_KEY is not configured on the server. The owner must attach the LLM_API_KEY environment secret before this endpoint can be used.",
      },
      500
    );
  }

  // 4. Proxy to the provider server-side.
  try {
    const result = await callLlm(prompt);
    return jsonResponse({ text: result.text, model: result.model }, 200);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "LLM request failed.";
    return jsonResponse({ error: message }, 502);
  }
}

// POST-only: reject every other method with JSON.
export async function GET() {
  return jsonResponse(
    { error: "Method not allowed. This endpoint accepts POST only." },
    405,
    { Allow: "POST" }
  );
}
