import { NextResponse } from "next/server";

/**
 * POST /api/llm —— 大模型运行时接口：接受请求并转发给 OpenAI 兼容上游。
 *
 * 密钥与上游地址只从标准环境变量读取（由站长在安全卡片中注入），绝不硬编码：
 * - LLM_API_KEY / OPENAI_API_KEY：上游密钥（任选其一）
 * - LLM_BASE_URL / OPENAI_BASE_URL：上游地址，默认 https://api.openai.com/v1
 * - LLM_MODEL：模型名，默认 gpt-4o-mini
 *
 * 无密钥时返回 503 + 明确提示（优雅降级），前端客户端按“暂不可用”兜底展示，
 * 站点其余功能不受影响、不会报错。
 */

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type LlmRequestBody = {
  prompt?: unknown;
  system?: unknown;
  messages?: unknown;
  temperature?: unknown;
  maxTokens?: unknown;
};

const DEFAULT_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_MODEL = "gpt-4o-mini";
const REQUEST_TIMEOUT_MS = 30000;

function resolveApiKey(): string | null {
  const candidates = [
    process.env.LLM_API_KEY,
    process.env.OPENAI_API_KEY,
    process.env.LLM_KEY
  ];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }
  return null;
}

function resolveBaseUrl(): string {
  const raw =
    process.env.LLM_BASE_URL ?? process.env.OPENAI_BASE_URL ?? DEFAULT_BASE_URL;
  return raw.trim().replace(/\/+$/, "");
}

function resolveModel(): string {
  const raw = process.env.LLM_MODEL ?? DEFAULT_MODEL;
  return raw.trim() || DEFAULT_MODEL;
}

function normalizeMessages(body: LlmRequestBody): ChatMessage[] | null {
  const messages: ChatMessage[] = [];

  if (typeof body.system === "string" && body.system.trim()) {
    messages.push({ role: "system", content: body.system.trim() });
  }

  if (Array.isArray(body.messages)) {
    for (const item of body.messages) {
      if (!item || typeof item !== "object") {
        continue;
      }
      const role = (item as { role?: unknown }).role;
      const content = (item as { content?: unknown }).content;
      if (
        (role === "system" || role === "user" || role === "assistant") &&
        typeof content === "string" &&
        content.trim()
      ) {
        messages.push({ role, content: content.trim() });
      }
    }
  } else if (typeof body.prompt === "string" && body.prompt.trim()) {
    messages.push({ role: "user", content: body.prompt.trim() });
  }

  if (!messages.some((message) => message.role !== "system")) {
    return null;
  }
  return messages;
}

function errorResponse(
  error: string,
  message: string,
  status: number
): NextResponse {
  return NextResponse.json({ ok: false, error, message }, { status });
}

export async function POST(request: Request) {
  let body: LlmRequestBody;
  try {
    body = (await request.json()) as LlmRequestBody;
  } catch {
    return errorResponse("invalid_request", "请求体必须是合法的 JSON。", 400);
  }

  const messages = normalizeMessages(body);
  if (!messages) {
    return errorResponse(
      "invalid_request",
      "请提供要处理的文本：{ prompt } 或 { messages }。",
      400
    );
  }

  const apiKey = resolveApiKey();
  if (!apiKey) {
    // 优雅降级：密钥尚未由站长经安全卡片注入，返回明确提示而不是让站点报错。
    return errorResponse(
      "llm_not_configured",
      "大模型密钥尚未配置。请站长在安全卡片中填写密钥（经环境变量 LLM_API_KEY 或 OPENAI_API_KEY 注入）后即可启用，站点其他功能不受影响。",
      503
    );
  }

  const temperature =
    typeof body.temperature === "number" &&
    body.temperature >= 0 &&
    body.temperature <= 2
      ? body.temperature
      : undefined;

  const maxTokens =
    typeof body.maxTokens === "number" &&
    Number.isFinite(body.maxTokens) &&
    body.maxTokens > 0
      ? Math.floor(body.maxTokens)
      : undefined;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const upstream = await fetch(`${resolveBaseUrl()}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: resolveModel(),
        messages,
        ...(temperature !== undefined ? { temperature } : {}),
        ...(maxTokens !== undefined ? { max_tokens: maxTokens } : {})
      }),
      signal: controller.signal
    });

    if (!upstream.ok) {
      return errorResponse(
        "upstream_error",
        `上游模型服务返回 ${upstream.status}，请稍后再试。`,
        502
      );
    }

    const data = (await upstream.json()) as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    const content = data.choices?.[0]?.message?.content;
    const text = typeof content === "string" ? content.trim() : "";

    if (!text) {
      return errorResponse("empty_result", "上游模型返回了空结果，请稍后再试。", 502);
    }

    return NextResponse.json({ ok: true, text });
  } catch {
    return errorResponse(
      "upstream_unavailable",
      "无法连接上游模型服务或请求超时，请稍后再试。",
      502
    );
  } finally {
    clearTimeout(timer);
  }
}

// 静态导出（output: "export"）构建期以 GET 渲染本路由并报告服务状态；
// 真正的转发逻辑在 POST 中，由具备服务端运行时的环境承载。
export async function GET() {
  const configured = resolveApiKey() !== null;
  return NextResponse.json({
    ok: true,
    configured,
    message: configured
      ? "POST /api/llm 已就绪，可以接受大模型请求。"
      : "POST /api/llm 暂未配置密钥：请站长在安全卡片中填写密钥后启用。"
  });
}
