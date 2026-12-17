/**
 * Server-side LLM access helper.
 *
 * SECURITY: the API key is read from `process.env.LLM_API_KEY` only. It must
 * never be hardcoded, committed, logged, or returned to a client.
 */

// --- Configuration: constants with optional environment overrides ---

/** Provider label; selects a default OpenAI-compatible base URL below. */
export const LLM_PROVIDER = process.env.LLM_PROVIDER ?? "openai";

const PROVIDER_DEFAULT_BASE_URLS: Record<string, string> = {
  openai: "https://api.openai.com/v1",
  groq: "https://api.groq.com/openai/v1",
  openrouter: "https://openrouter.ai/api/v1",
};

/** OpenAI-compatible chat completions base URL. */
export const LLM_BASE_URL =
  process.env.LLM_BASE_URL ??
  PROVIDER_DEFAULT_BASE_URLS[LLM_PROVIDER] ??
  PROVIDER_DEFAULT_BASE_URLS.openai;

/** Model name sent to the provider. */
export const LLM_MODEL = process.env.LLM_MODEL ?? "gpt-4o-mini";

/** Default system prompt applied to every proxied request. */
export const DEFAULT_SYSTEM_PROMPT =
  process.env.LLM_DEFAULT_PROMPT ??
  "You are a helpful assistant for ncharacter.online. Answer concisely.";

/** Reads the env key or throws a clear, actionable error when it is unset. */
export function requireApiKey(): string {
  const apiKey = process.env.LLM_API_KEY;
  if (typeof apiKey !== "string" || apiKey.trim() === "") {
    throw new Error(
      "LLM_API_KEY is not set. Attach the owner's LLM_API_KEY environment secret (Shipsite secure card) to the deployment before using the LLM endpoint."
    );
  }
  return apiKey;
}

/** Non-throwing check used by the API route to fail fast with a clear message. */
export function isApiKeyConfigured(): boolean {
  try {
    requireApiKey();
    return true;
  } catch {
    return false;
  }
}

export interface LlmCallResult {
  text: string;
  model: string;
}

/**
 * Calls the configured OpenAI-compatible chat completions endpoint with the
 * env-provided key. The key is only ever placed in the server-side
 * Authorization header and is never logged or echoed in error messages.
 */
export async function callLlm(prompt: string): Promise<LlmCallResult> {
  const apiKey = requireApiKey();
  const response = await fetch(`${LLM_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: LLM_MODEL,
      messages: [
        { role: "system", content: DEFAULT_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    // Surface the HTTP status only; never echo headers or key material.
    throw new Error(
      `LLM provider "${LLM_PROVIDER}" responded with status ${response.status}.`
    );
  }

  const data: unknown = await response.json();
  const text = extractCompletionText(data);
  if (text === null) {
    throw new Error("LLM provider returned no completion text.");
  }
  return { text, model: LLM_MODEL };
}

/** Minimal parse of an OpenAI-shaped completion payload. */
function extractCompletionText(data: unknown): string | null {
  if (typeof data !== "object" || data === null) return null;
  const choices = (data as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) return null;
  const message = (choices[0] as { message?: { content?: unknown } }).message;
  const content = message?.content;
  if (typeof content !== "string" || content.trim() === "") return null;
  return content;
}
