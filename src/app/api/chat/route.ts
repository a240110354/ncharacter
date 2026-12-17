/**
 * POST /api/chat — a secure, server-only proxy to the LLM provider.
 *
 * The provider API key is read from the server-only environment variable
 * OPENAI_API_KEY, supplied by the owner through the platform secure card.
 * It is never hardcoded, never bundled into client code and never returned
 * to the browser.
 *
 * Optional server-only environment variables:
 * - OPENAI_BASE_URL: override to target any OpenAI-compatible provider
 *   (default: https://api.openai.com/v1)
 * - OPENAI_MODEL: default model when the request does not provide one
 *   (default: gpt-4o-mini)
 */

import { NextResponse } from "next/server";

export const runtime = "nodejs";

const DEFAULT_MODEL = "gpt-4o-mini";
const DEFAULT_BASE_URL = "https://api.openai.com/v1";
const MAX_MESSAGES = 50;
const MAX_MESSAGE_LENGTH = 8000;
const UPSTREAM_TIMEOUT_MS = 30000;

type ChatRole = "system" | "user" | "assistant";

interface ChatMessage {
  role: ChatRole;
  content: string;
}

type ParsedBody =
  | { ok: true; messages: ChatMessage[]; model: string }
  | { ok: false; message: string };

const VALID_ROLES = new Set<string>(["system", "user", "assistant"]);

function errorResponse(status: number, code: string, message: string): NextResponse {
  return NextResponse.json({ error: { code, message } }, { status });
}

function parseBody(body: unknown): ParsedBody {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, message: "Request body must be a JSON object." };
  }

  const { messages, model } = body as { messages?: unknown; model?: unknown };

  if (!Array.isArray(messages) || messages.length === 0) {
    return { ok: false, message: "messages must be a non-empty array of chat messages." };
  }
  if (messages.length > MAX_MESSAGES) {
    return { ok: false, message: `messages must contain at most ${MAX_MESSAGES} items.` };
  }

  const normalized: ChatMessage[] = [];
  for (const item of messages) {
    if (typeof item !== "object" || item === null) {
      return {
        ok: false,
        message: "Each message must be an object with role and content fields.",
      };
    }
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (typeof role !== "string" || !VALID_ROLES.has(role)) {
      return {
        ok: false,
        message: "Each message role must be one of: system, user, assistant.",
      };
    }
    if (typeof content !== "string" || content.trim().length === 0) {
      return { ok: false, message: "Each message content must be a non-empty string." };
    }
    if (content.length > MAX_MESSAGE_LENGTH) {
      return {
        ok: false,
        message: `Each message content must be at most ${MAX_MESSAGE_LENGTH} characters.`,
      };
    }
    normalized.push({ role: role as ChatRole, content });
  }

  let resolvedModel = DEFAULT_MODEL;
  if (model !== undefined) {
    if (typeof model !== "string" || model.trim().length === 0) {
      return { ok: false, message: "model must be a non-empty string when provided." };
    }
    resolvedModel = model.trim();
  } else {
    const envModel = process.env.OPENAI_MODEL?.trim();
    if (envModel) {
      resolvedModel = envModel;
    }
  }

  return { ok: true, messages: normalized, model: resolvedModel };
}

interface UpstreamSuccess {
  choices?: Array<{ message?: { content?: unknown } }>;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "invalid_json", "Request body must be valid JSON.");
  }

  const parsed = parseBody(body);
  if (!parsed.ok) {
    return errorResponse(400, "invalid_request", parsed.message);
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return errorResponse(
      500,
      "server_misconfigured",
      "The LLM provider key is not configured on the server.",
    );
  }

  const envBaseUrl = process.env.OPENAI_BASE_URL?.trim();
  const baseUrl = (envBaseUrl ? envBaseUrl : DEFAULT_BASE_URL).replace(/\/+$/, "");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  let upstream: Response | null = null;
  let timedOut = false;
  try {
    upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Server-only: the owner key is attached here and never leaves this route.
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model: parsed.model, messages: parsed.messages }),
      signal: controller.signal,
    });
  } catch (err) {
    timedOut = err instanceof Error && err.name === "AbortError";
  } finally {
    clearTimeout(timeout);
  }

  if (!upstream) {
    return timedOut
      ? errorResponse(504, "upstream_timeout", "The LLM provider did not respond in time.")
      : errorResponse(502, "upstream_unreachable", "Could not reach the LLM provider.");
  }

  if (!upstream.ok) {
    let detail = "";
    try {
      const payload = (await upstream.json()) as { error?: { message?: unknown } };
      const message = payload?.error?.message;
      if (typeof message === "string") {
        detail = message;
      }
    } catch {
      // Upstream body was not JSON; fall back to the generic message.
    }
    return errorResponse(502, "upstream_error", detail || "The LLM provider returned an error.");
  }

  const data = (await upstream.json().catch(() => null)) as UpstreamSuccess | null;
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string") {
    return errorResponse(
      502,
      "upstream_error",
      "The LLM provider returned an unexpected response.",
    );
  }

  return NextResponse.json({
    message: { role: "assistant", content },
    model: parsed.model,
  });
}
