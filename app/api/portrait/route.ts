/**
 * POST /api/portrait — 真实出图后端路由。
 *
 * 所需环境变量（部署时由平台注入，请勿写入仓库或代码）：
 *   IMAGE_API_KEY  — 外部图像生成服务商的 API 密钥（必填；缺失时本路由返回 501）
 *   IMAGE_API_URL  — 图像生成 API 端点（可选；缺失时回退到 OpenAI 风格
 *                    images/generations 默认端点）
 *
 * 请求体：{ profile: { name, age, gender, appearance, personality, outfit, other } }
 * 成功响应：{ imageUrl: string } 或 { imageUrl: string, base64: true }
 * 失败响应：{ error: string }，附相应 HTTP 状态码（501 / 400 / 502 / 504）。
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TIMEOUT_MS = 60_000;

type Profile = {
  name?: string;
  age?: string;
  gender?: string;
  appearance?: string;
  personality?: string;
  outfit?: string;
  other?: string;
};

function buildPrompt(profile: Profile): string {
  const parts = [
    profile.gender ? `性别：${profile.gender}` : "",
    profile.age ? `年龄：${profile.age}` : "",
    profile.appearance ? `外貌：${profile.appearance}` : "",
    profile.outfit ? `服饰：${profile.outfit}` : "",
    profile.personality ? `气质：${profile.personality}` : "",
    profile.other ? `其他：${profile.other}` : "",
  ].filter(Boolean);
  const who = profile.name ? `为角色「${profile.name}」` : "为角色";
  return `${who}绘制一张竖版人物肖像插画：${parts.join("；")}。风格统一、清晰、无文字。`;
}

function jsonError(status: number, error: string): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function POST(request: Request): Promise<Response> {
  // 密钥只经环境变量注入；缺失时明确 501，绝不返回占位图。
  const apiKey = process.env.IMAGE_API_KEY;
  if (!apiKey) {
    return jsonError(
      501,
      "未配置图像生成密钥：请在部署环境中设置 IMAGE_API_KEY（可选 IMAGE_API_URL）后重试。"
    );
  }

  let profile: Profile;
  try {
    const body = (await request.json()) as { profile?: Profile };
    profile = body.profile ?? {};
  } catch {
    return jsonError(400, "请求体不是合法 JSON。");
  }

  const prompt = buildPrompt(profile);
  if (!profile.appearance && !profile.outfit && !profile.other && !profile.name) {
    return jsonError(400, "人物档案为空，请先填写或提取人物信息。");
  }

  const endpoint =
    process.env.IMAGE_API_URL || "https://api.openai.com/v1/images/generations";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.IMAGE_API_MODEL || "gpt-image-1",
        prompt,
        n: 1,
        size: "1024x1536",
      }),
      signal: controller.signal,
    });

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      return jsonError(
        502,
        `图像服务返回错误（HTTP ${upstream.status}）${
          detail ? `：${detail.slice(0, 300)}` : ""
        }`
      );
    }

    const data = (await upstream.json()) as {
      data?: { url?: string; b64_json?: string }[];
    };
    const item = data.data?.[0];
    if (item?.url) {
      return Response.json({ imageUrl: item.url });
    }
    if (item?.b64_json) {
      return Response.json({ imageUrl: `data:image/png;base64,${item.b64_json}` });
    }
    return jsonError(502, "图像服务未返回图片数据。");
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return jsonError(504, "图像生成超时，请稍后重试。");
    }
    return jsonError(
      502,
      `图像生成请求失败：${err instanceof Error ? err.message : String(err)}`
    );
  } finally {
    clearTimeout(timer);
  }
}
