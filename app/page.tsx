"use client";

import { useEffect, useState } from "react";
import { Citation, Profile, emptyProfile, extractProfile } from "./lib/extract";
import { StoredResult, loadState, saveState } from "./lib/storage";
import ProfileForm from "./components/ProfileForm";
import ResultPanel from "./components/ResultPanel";
import { downloadCharacterCard, triggerDownload } from "./components/CharacterCard";

export default function Home() {
  const [hydrated, setHydrated] = useState(false);
  const [description, setDescription] = useState("");
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [citations, setCitations] = useState<Citation[]>([]);
  const [locked, setLocked] = useState(false);
  const [result, setResult] = useState<StoredResult>({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const stored = loadState();
    if (stored) {
      if (stored.profile) setProfile({ ...emptyProfile, ...stored.profile });
      if (typeof stored.locked === "boolean") setLocked(stored.locked);
      if (stored.result) setResult(stored.result);
      if (typeof stored.description === "string") setDescription(stored.description);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState({ description, profile, locked, result });
  }, [hydrated, description, profile, locked, result]);

  function handleExtract() {
    const { profile: extracted, citations: cites } = extractProfile(description);
    setCitations(cites);
    if (cites.length === 0) {
      setNotice("未能从描述中识别出可提取的字段，请补充姓名、外貌、性格等信息。");
      return;
    }
    setNotice("");
    setProfile((prev) => ({ ...prev, ...extracted }));
  }

  async function handleGenerate() {
    setBusy(true);
    setNotice("");
    try {
      const res = await fetch("/api/portrait", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        setResult({
          error: `生成失败（HTTP ${res.status}）：${text || res.statusText || "接口不可用"}`,
        });
        return;
      }
      const data = (await res.json()) as { imageUrl?: string; error?: string };
      if (data.imageUrl) {
        setResult({ imageUrl: data.imageUrl });
      } else {
        setResult({ error: data.error || "接口未返回图片地址，请稍后重试。" });
      }
    } catch (err) {
      setResult({
        error: `生成请求失败：${err instanceof Error ? err.message : String(err)}`,
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleDownloadPortrait() {
    if (!result.imageUrl) return;
    try {
      const blob = await (await fetch(result.imageUrl)).blob();
      triggerDownload(
        URL.createObjectURL(blob),
        `${profile.name || "character"}-portrait.png`
      );
    } catch (err) {
      setNotice(`肖像下载失败：${err instanceof Error ? err.message : String(err)}`);
    }
  }

  async function handleDownloadCard() {
    try {
      await downloadCharacterCard(profile, result.imageUrl);
    } catch (err) {
      setNotice(`角色卡下载失败：${err instanceof Error ? err.message : String(err)}`);
    }
  }

  return (
    <main className="container">
      <h1>人物档案生成</h1>
      <p className="subtitle">输入人物描述，提取档案，生成肖像并下载 PNG 角色卡。</p>
      <div className="split">
        <section>
          <div className="panel">
            <h2>人物描述</h2>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="例如：她名叫林晚，二十六岁，性格沉静内敛，外貌清瘦，常穿一件米白色长风衣。"
            />
            <div className="btn-row">
              <button
                type="button"
                className="btn secondary"
                onClick={handleExtract}
                disabled={locked || !description.trim()}
              >
                提取档案
              </button>
            </div>
          </div>

          <div className="panel">
            <h2>人物档案 {locked ? "（已锁定）" : ""}</h2>
            <ProfileForm profile={profile} locked={locked} onChange={setProfile} />
            <div className="lock-row">
              <input
                id="lock-toggle"
                type="checkbox"
                checked={locked}
                onChange={(e) => setLocked(e.target.checked)}
              />
              <label htmlFor="lock-toggle" style={{ margin: 0 }}>
                锁定档案（锁定后禁止编辑）
              </label>
            </div>
            <div className="btn-row">
              <button type="button" className="btn" onClick={handleGenerate} disabled={busy}>
                {busy ? "生成中…" : "生成肖像"}
              </button>
              <button
                type="button"
                className="btn secondary"
                onClick={handleDownloadPortrait}
                disabled={!result.imageUrl}
              >
                下载肖像
              </button>
              <button type="button" className="btn secondary" onClick={handleDownloadCard}>
                下载 PNG 角色卡
              </button>
            </div>
            {notice ? <p className="error" style={{ marginTop: 8 }}>{notice}</p> : null}
          </div>
        </section>

        <section>
          <ResultPanel result={result} citations={citations} />
        </section>
      </div>

      <footer className="footer">
        <a href="/pricing">定价</a>
        <a href="/privacy">隐私政策</a>
        <span>© ncharacter.online</span>
      </footer>
    </main>
  );
}
