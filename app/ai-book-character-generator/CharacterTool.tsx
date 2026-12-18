"use client";

import { useMemo, useRef, useState } from "react";
import {
  portraitDirections,
  toolCopy,
  workedExample,
} from "../../content/pages/ai-book-character-generator";

type ProfileKey = keyof typeof toolCopy.profileFields;

interface ExtractedTrait {
  field: ProfileKey;
  fieldLabel: string;
  quote: string;
  inferred: boolean;
}

type DownloadFormat = "markdown" | "json";

const EMPTY_PROFILE: Record<ProfileKey, string> = {
  name: "",
  age: "",
  face: "",
  hair: "",
  clothing: "",
  build: "",
  accessories: "",
  vibe: "",
};

const FIELD_RULES: Array<{ field: ProfileKey; pattern: RegExp }> = [
  {
    field: "age",
    pattern: /\d{1,2}\s*(岁|上下|出头|有余)|少年|青年|中年|壮年|老年|年纪/,
  },
  {
    field: "face",
    pattern: /眉|眼(?!镜)|眸|瞳|脸颊|脸色|额头|鼻梁|鼻|唇|嘴角|疤|痣|雀斑|皱纹|细纹|酒窝|胎记/,
  },
  {
    field: "hair",
    pattern: /头发|发丝|长发|短发|卷发|直发|白发|黑发|发色|发髻|髻|辫|刘海|鬓角|鬓/,
  },
  {
    field: "clothing",
    pattern: /布衫|衬衫|衫|衣|裙|裤|袍|外套|夹克|西装|制服|围巾|帽子|鞋|靴|袖口|领口|裙摆|披着|戴着/,
  },
  {
    field: "accessories",
    pattern: /手里|手中|攥|握着|拎|提着|挎|背着|拿着|挂着|项链|戒指|手镯|眼镜|饭盒|包袱|口袋|拐杖/,
  },
  {
    field: "build",
    pattern: /走路|步伐|脚步|肩膀|脊背|身形|身材|高挑|瘦|胖|苗条|健壮|姿态|站在|站着|坐在|蹲|前倾|挺直|驼背/,
  },
  {
    field: "vibe",
    pattern: /气质|神情|神色|眼神|精气神|疲惫|风尘仆仆|利落|从容/,
  },
];

const ENGLISH_FIELD_RULES: Partial<Record<ProfileKey, RegExp>> = {
  age: /\b(?:\d{1,3}[- ]years?[- ]old|aged? \d{1,3}|teenager|young adult|middle-aged|elderly|(?:early|mid|late)[ -]?(?:twenties|thirties|forties|fifties|sixties|seventies))\b/i,
  face: /\b(?:eyes?|eyebrows?|brows?|cheeks?|cheekbones?|forehead|nose|lips?|chin|jawline|scars?|freckles|wrinkles?|dimples?|birthmarks?)\b/i,
  hair: /\b(?:hair|haircut|hairstyle|curls?|braids?|ponytail|bun|bangs|beard|moustache|mustache)\b/i,
  clothing: /\b(?:shirts?|coats?|jackets?|dresses|dress|skirts?|trousers|pants|robes?|scarves|scarf|uniforms?|boots?|shoes?|sleeves?|cuffs?|collars?|hats?)\b/i,
  accessories: /\b(?:holding|carrying|clutching|necklaces?|rings?|bracelets?|glasses|bags?|canes?|lunchboxes?|lunchbox|lockets?)\b/i,
  build: /\b(?:tall|short stature|slender|stocky|lean|muscular|shoulders?|posture|stride|walks?|walked|stooped|hunched|upright)\b/i,
  vibe: /\b(?:expression|gaze|weary|tired|calm|composed|stern|restless)\b/i,
};

const INFERENCE_MARKERS = /像是|好像|仿佛|似乎|显得|似的|大概|也许|或许|约莫|可能|看起来|看上去|据说|\b(?:perhaps|maybe|probably|possibly|apparently|seems?|seemed|appears?|appeared|as if|as though|might|could be|looks? like|looked like)\b/i;

const NO_MATCH_MESSAGE =
  "没有在原文里找到可提取的外貌线索。试着加入带具体名词和动作的句子（衣物、疤痕、手持物、走路姿态），或者点上面的“填入示例原文”，看看什么样的描写能出结果。";

function extractTraits(passage: string): ExtractedTrait[] {
  const sentences = passage
    .split(/[。！？!?；;\n\r]+|\.(?=\s|$)/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const traits: ExtractedTrait[] = [];
  for (const sentence of sentences) {
    for (const rule of FIELD_RULES) {
      if (rule.pattern.test(sentence) || ENGLISH_FIELD_RULES[rule.field]?.test(sentence)) {
        traits.push({
          field: rule.field,
          fieldLabel: toolCopy.profileFields[rule.field],
          quote: sentence,
          inferred: INFERENCE_MARKERS.test(sentence),
        });
      }
    }
  }
  return traits;
}

export default function CharacterTool() {
  const [passage, setPassage] = useState("");
  const [traits, setTraits] = useState<ExtractedTrait[]>([]);
  const [hasExtracted, setHasExtracted] = useState(false);
  const [profile, setProfile] = useState<Record<ProfileKey, string>>({
    ...EMPTY_PROFILE,
  });
  const autoFilledRef = useRef<Record<ProfileKey, string>>({ ...EMPTY_PROFILE });
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const updateProfile = (field: ProfileKey, value: string) => {
    setCopiedIndex(null);
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const updatePassage = (value: string) => {
    setCopiedIndex(null);
    setPassage(value);
    if (hasExtracted) {
      setTraits([]);
      setHasExtracted(false);
      const previous = autoFilledRef.current;
      setProfile((current) => {
        const next = { ...current };
        for (const field of Object.keys(previous) as ProfileKey[]) {
          if (current[field] === previous[field]) {
            next[field] = "";
          }
        }
        return next;
      });
      autoFilledRef.current = { ...EMPTY_PROFILE };
    }
  };

  const handleLoadExample = () => {
    updatePassage(workedExample.passage);
  };

  const handleExtract = () => {
    setCopiedIndex(null);
    if (!passage.trim()) {
      setTraits([]);
      setHasExtracted(true);
      return;
    }
    const found = extractTraits(passage);
    const grouped: Partial<Record<ProfileKey, string[]>> = {};
    for (const trait of found) {
      const entry = trait.inferred
        ? `【${toolCopy.inferenceLabel}，请核对】${trait.quote}`
        : trait.quote;
      const bucket = grouped[trait.field];
      if (bucket) {
        bucket.push(entry);
      } else {
        grouped[trait.field] = [entry];
      }
    }
    const nextProfile = { ...profile };
    const updates: Partial<Record<ProfileKey, string>> = {};
    for (const field of Object.keys(grouped) as ProfileKey[]) {
      const quotes = grouped[field];
      if (!quotes) {
        continue;
      }
      const merged = quotes.join("；");
      const untouched =
        profile[field].trim() === "" ||
        profile[field] === autoFilledRef.current[field];
      if (untouched) {
        nextProfile[field] = merged;
        updates[field] = merged;
      }
    }
    autoFilledRef.current = { ...autoFilledRef.current, ...updates };
    setTraits(found);
    setProfile(nextProfile);
    setHasExtracted(true);
  };

  const portraitPrompts = useMemo(() => {
    const value = (field: ProfileKey) => profile[field].trim();
    const name = value("name");
    const title = name ? `角色「${name}」` : "角色";
    const join = (parts: Array<string | false>) =>
      parts.filter((part): part is string => Boolean(part)).join("；");

    const realistic = join([
      (name || value("age")) && [title, value("age")].filter(Boolean).join("，"),
      value("face") && `面部：${value("face")}`,
      value("hair") && `发型发色：${value("hair")}`,
      value("clothing") && `衣着（保留材质细节）：${value("clothing")}`,
      value("accessories") && `随身物件：${value("accessories")}`,
      value("vibe") && `整体气质：${value("vibe")}`,
      "写实风格肖像，自然光，清晰的面部细节，背景克制",
    ]);
    const sketch = join([
      value("face") && `面部：${value("face")}`,
      value("hair") && `发型：${value("hair")}`,
      value("build") && `体态：${value("build")}`,
      "黑白线稿、概念草图风格，只保留结构与轮廓特征，弱化颜色和材质",
    ]);
    const scene = join([
      (name || value("age")) && [title, value("age")].filter(Boolean).join("，"),
      value("build") && `体态：${value("build")}`,
      value("clothing") && `衣着：${value("clothing")}`,
      value("accessories") && `随身物件：${value("accessories")}`,
      "时代场景插画，人物为画面主体，优先表现档案中写明的动作和环境线索",
    ]);
    const closeup = join([
      value("face") && `面部：${value("face")}`,
      value("hair") && `发型细节：${value("hair")}`,
      value("vibe") && `神情：${value("vibe")}`,
      "情绪特写，突出档案中的面部细节和神情，浅景深，其余元素退到焦外",
    ]);
    const prompts = [realistic, sketch, scene, closeup];
    return portraitDirections.map((direction, index) => {
      const body = prompts[index] ?? "根据角色档案各字段生成这段肖像提示词";
      return {
        name: direction.name,
        prompt: `${body}。`,
      };
    });
  }, [profile]);

  const buildSheet = () => {
    const lines: string[] = ["# 角色设定表", ""];
    const source = passage.trim();
    if (source) {
      lines.push("> 来源段落", "", "```", source, "```", "");
    }
    lines.push("## 角色档案", "");
    for (const key of Object.keys(toolCopy.profileFields) as ProfileKey[]) {
      lines.push(`- ${toolCopy.profileFields[key]}：${profile[key].trim() || "（未填写）"}`);
    }
    lines.push("", "## 外貌特征与原文出处", "");
    if (traits.length === 0) {
      lines.push("（尚未提取特征）");
    } else {
      traits.forEach((trait, index) => {
        const mark = trait.inferred
          ? `${toolCopy.inferenceLabel}：原句含推测语气，请核对`
          : `${toolCopy.evidenceLabel}：直接引用原文`;
        lines.push(`${index + 1}. ${trait.fieldLabel}——「${trait.quote}」（${mark}）`);
      });
    }
    lines.push("", "## 四个肖像方向提示词", "");
    for (const item of portraitPrompts) {
      lines.push(`### ${item.name}`, "", item.prompt, "");
    }
    lines.push(
      "---",
      "",
      "本设定表由 /ai-book-character-generator 生成。原文引文与编辑后的档案分别保存；手动补充的设定不代表原文事实。推断标记仅提示原句含有推测用语。",
    );
    return lines.join("\n");
  };

  const buildSheetJson = () => ({
    generatedAt: new Date().toISOString(),
    sourcePassage: passage.trim(),
    profile: (Object.keys(toolCopy.profileFields) as ProfileKey[]).reduce<Record<string, string>>(
      (fields, key) => {
        fields[key] = profile[key].trim();
        return fields;
      },
      {},
    ),
    traits: traits.map((trait, index) => ({
      order: index + 1,
      field: trait.field,
      fieldLabel: trait.fieldLabel,
      quote: trait.quote,
      evidenceType: trait.inferred ? "inference" : "direct-quote",
    })),
    portraitPrompts,
    generator: "/ai-book-character-generator",
  });

  const handleDownload = (format: DownloadFormat) => {
    const isJson = format === "json";
    const content = isJson ? JSON.stringify(buildSheetJson(), null, 2) : buildSheet();
    const blob = new Blob([content], {
      type: isJson ? "application/json;charset=utf-8" : "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const safeName =
      profile.name
        .trim()
        .replace(/[\\/:*?"<>|\s]+/g, "-")
        .replace(/^-+|-+$/g, "") || "character";
    anchor.href = url;
    anchor.download = `${safeName}-角色设定表.${isJson ? "json" : "md"}`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async (index: number) => {
    const item = portraitPrompts[index];
    if (!item) {
      return;
    }
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopiedIndex(index);
      window.setTimeout(() => {
        setCopiedIndex((current) => (current === index ? null : current));
      }, 1600);
    } catch {
      setCopiedIndex(null);
    }
  };

  return (
    <div className="tool">
      <div className="tool-step">
        <div className="tool-step-head">
          <label htmlFor="tool-passage">{toolCopy.passageLabel}</label>
          <button type="button" className="tool-ghost-button" onClick={handleLoadExample}>
            填入示例原文
          </button>
        </div>
        <textarea
          id="tool-passage"
          className="tool-passage"
          rows={5}
          aria-describedby="tool-extract-hint tool-extract-status"
          value={passage}
          placeholder={toolCopy.passagePlaceholder}
          onChange={(event) => updatePassage(event.target.value)}
        />
        <div className="tool-actions">
          <button type="button" className="tool-primary-button" onClick={handleExtract}>
            {toolCopy.extractButton}
          </button>
          <p className="tool-hint" id="tool-extract-hint">{toolCopy.extractHint}</p>
        </div>
      </div>

      <div className="tool-step">
        <h3 className="tool-subheading">提取结果 · Source quotes</h3>
        <p id="tool-extract-status" role="status" className={traits.length ? "tool-hint" : "tool-empty"}>
          {!hasExtracted
            ? toolCopy.emptyState
            : !passage.trim()
              ? toolCopy.emptyPassage
              : traits.length === 0
                ? NO_MATCH_MESSAGE
                : `找到 ${traits.length} 条线索，其中 ${traits.filter((trait) => trait.inferred).length} 条含推测用语。请对照原文核实，未标记推断的引文也需自行判断。`}
        </p>
        {traits.length > 0 && (
          <ol className="tool-traits">
            {traits.map((trait, index) => (
              <li key={`${trait.field}-${index}`} className="tool-trait">
                <strong>
                  {index + 1}. {trait.fieldLabel}
                </strong>
                <span className={trait.inferred ? "tool-badge" : "tool-trait-label"}>
                  {trait.inferred ? `${toolCopy.inferenceLabel} · Inference — 请核对` : `${toolCopy.evidenceLabel} · Direct quote`}
                </span>
                <span className="tool-trait-quote">
                  <span className="tool-trait-label">原文：</span>
                  「{trait.quote}」
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="tool-step">
        <h3 className="tool-subheading">{toolCopy.profileLabel}</h3>
        <p className="tool-hint">{toolCopy.profileHint}</p>
        <div className="tool-profile">
          {(Object.keys(toolCopy.profileFields) as ProfileKey[]).map((field) => {
            const inputId = `tool-profile-${field}`;
            const fieldLabel = toolCopy.profileFields[field];
            if (field === "name" || field === "age") {
              return (
                <div key={field} className="tool-field">
                  <label htmlFor={inputId}>{fieldLabel}</label>
                  <input
                    id={inputId}
                    value={profile[field]}
                    onChange={(event) => updateProfile(field, event.target.value)}
                  />
                </div>
              );
            }
            return (
              <div key={field} className="tool-field">
                <label htmlFor={inputId}>{fieldLabel}</label>
                <textarea
                  id={inputId}
                  rows={2}
                  value={profile[field]}
                  onChange={(event) => updateProfile(field, event.target.value)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="tool-step">
        <h3 className="tool-subheading">{toolCopy.directionsLabel}</h3>
        <p className="tool-hint">{toolCopy.compareHint}</p>
        <div className="tool-directions">
          {portraitPrompts.map((item, index) => (
            <div key={item.name} className="tool-direction">
              <div className="tool-direction-head">
                <h4>{item.name}</h4>
                <button
                  type="button"
                  className="tool-ghost-button"
                  onClick={() => handleCopy(index)}
                >
                  {copiedIndex === index ? "已复制 ✓" : "复制提示词"}
                </button>
              </div>
              <p className="tool-direction-prompt">{item.prompt}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="tool-step">
        <div className="tool-actions">
          <button
            type="button"
            className="tool-primary-button"
            onClick={() => handleDownload("markdown")}
          >
            {toolCopy.downloadButton}
          </button>
          <button
            type="button"
            className="tool-ghost-button"
            onClick={() => handleDownload("json")}
          >
            下载 JSON 设定表
          </button>
          <p className="tool-hint">
            设定表可保存为 Markdown 纯文本或 JSON：角色档案、逐条特征与出处、四个方向的提示词都在里面，任何编辑器都能打开。
          </p>
        </div>
      </div>
    </div>
  );
}
