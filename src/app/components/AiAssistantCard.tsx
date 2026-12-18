"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type AssistantStatus = "idle" | "loading" | "ready" | "unavailable";

export default function AiAssistantCard() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState<AssistantStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed || status === "loading") {
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("/api/llm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed })
      });
      if (!response.ok) {
        throw new Error(`请求失败：${response.status}`);
      }
      const data = (await response.json()) as { text?: string };
      const text = typeof data.text === "string" ? data.text.trim() : "";
      if (!text) {
        throw new Error("服务返回了空结果");
      }
      setResult(text);
      setStatus("ready");
    } catch {
      setResult("");
      setStatus("unavailable");
    }
  }

  return (
    <section className="section">
      <div className="container">
        <div className="ai-card">
          <h2 className="section-title">在线体验 AI 助手</h2>
          <p className="section-sub">
            输入一句话或一段文字，让 AI 助手帮你润色。服务由站点统一配置的大模型密钥驱动。
          </p>
          <form className="ai-form" onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="ai-prompt">
              想要润色的文字
            </label>
            <textarea
              id="ai-prompt"
              name="prompt"
              rows={3}
              maxLength={500}
              placeholder="例如：帮我把「这个方案挺好的」润色得更正式一些。"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
            />
            <div className="ai-form-actions">
              <button
                type="submit"
                className="button button-primary"
                disabled={status === "loading" || prompt.trim().length === 0}
              >
                {status === "loading" ? "正在思考…" : "发送给 AI 助手"}
              </button>
              <span className="ai-hint">最多 500 字</span>
            </div>
          </form>
          {status === "unavailable" ? (
            <p className="ai-status ai-status-muted">
              AI 服务暂未配置密钥或暂不可用，站点其他功能不受影响，稍后再试即可。
            </p>
          ) : null}
          {status === "ready" ? (
            <div className="ai-result">
              <h3>AI 助手的回复</h3>
              <p>{result}</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
