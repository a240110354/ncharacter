import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI 小说角色生成器：把人物描写变成角色档案",
  description:
    "粘贴一段人物描写，逐条提取外貌特征并保留原文出处，编辑成角色档案，比较四种肖像方向提示词，下载角色设定表。工具在浏览器中运行，原文不会上传。",
};

const highlights = [
  {
    title: "证据先行",
    body: "每一条提取结果都保留完整原句；含“像是”“似乎”等推测用语的句子会标为推断，提醒你核对后再收进档案。",
  },
  {
    title: "档案可编辑",
    body: "自动填入的原句可以直接精简成设定，缺少原文依据的字段留空；手动补充的内容在设定表里与引文分开保存。",
  },
  {
    title: "四个肖像方向",
    body: "同一份档案生成写实肖像、线稿草图、时代场景插画和情绪特写四段提示词，修改档案后相关提示词同步更新。",
  },
  {
    title: "设定表可带走",
    body: "整份档案连同逐条出处和四段提示词导出为 Markdown 或 JSON，任何编辑器都能打开，跟着稿子走。",
  },
];

export default function HomePage() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="page-kicker">Fiction character tools</p>
        <h1>AI 小说角色生成器</h1>
        <p className="page-tagline">
          把一段真实的人物描写变成可核对的档案：逐条提取外貌特征并保留原文出处，比较四种肖像方向，下载角色设定表。工具完全在你的浏览器里运行。
        </p>
      </header>

      <section className="section">
        <h2>从这里开始</h2>
        <p>
          角色生成工具在它的独立页面上：粘贴一段中文或英文的人物描写，点“提取外貌特征”，核对每一条原句，然后编辑档案、比较四段肖像提示词、下载设定表。
        </p>
        <p className="cta-link">
          <Link href="/ai-book-character-generator">打开角色生成工具 · Paste your passage →</Link>
        </p>
      </section>

      <section className="section">
        <h2>这个工具做什么</h2>
        <div className="guidance-grid">
          {highlights.map((item) => (
            <div key={item.title} className="evidence-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="page-footer">
        <p>工具在你的浏览器里运行，粘贴的原文不会上传到任何服务器。</p>
      </footer>
    </main>
  );
}
