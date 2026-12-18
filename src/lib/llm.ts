/**
 * 最简的客户端调用辅助：向运行时接口 POST /api/llm 发送大模型请求。
 *
 * 该辅助承诺“绝不抛错”：无论接口缺失（静态托管返回 404/405）、密钥未配置
 * （接口返回降级响应）还是网络异常，都以 { ok: false, message } 结果返回，
 * 由调用方做兜底展示，保证站点不因 AI 能力缺失而报错。
 */

export type LlmClientMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmClientPayload = {
  prompt?: string;
  system?: string;
  messages?: LlmClientMessage[];
  temperature?: number;
  maxTokens?: number;
};

export type LlmClientResult =
  | { ok: true; text: string }
  | { ok: false; message: string };

const FALLBACK_MESSAGE = "AI 服务暂未配置密钥或暂不可用，请稍后再试。";

export async function requestLlmText(
  payload: LlmClientPayload,
  options?: { signal?: AbortSignal }
): Promise<LlmClientResult> {
  try {
    const response = await fetch("/api/llm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: options?.signal
    });

    let data: Record<string, unknown> = {};
    try {
      const parsed: unknown = await response.json();
      if (parsed && typeof parsed === "object") {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      // 静态托管可能返回 HTML 错误页，解析失败时按降级处理。
    }

    const text = typeof data.text === "string" ? data.text.trim() : "";
    if (response.ok && text) {
      return { ok: true, text };
    }

    const message =
      typeof data.message === "string" && data.message.trim()
        ? data.message.trim()
        : FALLBACK_MESSAGE;
    return { ok: false, message };
  } catch {
    return { ok: false, message: FALLBACK_MESSAGE };
  }
}
