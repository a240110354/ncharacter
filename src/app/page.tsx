import Link from "next/link";
import AiAssistantCard from "./components/AiAssistantCard";

const features = [
  {
    title: "一键改写",
    description: "保留原意的前提下换一种说法，正式、轻松或简洁的语气一键切换。"
  },
  {
    title: "智能摘要",
    description: "把长文档压缩成要点清单，快速抓住重点，节省阅读时间。"
  },
  {
    title: "多语言翻译",
    description: "面向日常办公与内容创作的自然译文，而不是生硬的逐词直译。"
  },
  {
    title: "隐私优先",
    description: "文本仅在处理请求期间传输给模型服务，不做二次存储与训练。"
  }
];

const steps = [
  { step: "01", title: "输入文本", description: "粘贴一段话、一篇文章或一个提纲。" },
  { step: "02", title: "选择能力", description: "改写、摘要、翻译或润色，按需选择。" },
  { step: "03", title: "获得结果", description: "几秒钟内得到可直接使用的文本结果。" }
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">ncharacter.online</p>
          <h1>
            把大模型变成你的<span className="accent">文字助手</span>
          </h1>
          <p className="hero-lede">
            N 字符把大模型能力封装成简单好用的文本工具：改写、摘要、翻译、润色，一次点击完成，无需研究任何提示词。
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/pricing/">
              查看定价
            </Link>
            <Link className="button button-ghost" href="/about/">
              了解我们
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">核心能力</h2>
          <p className="section-sub">四个高频文字场景，覆盖日常写作与处理需求。</p>
          <div className="grid grid-4">
            {features.map((feature) => (
              <article className="card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">工作原理</h2>
          <p className="section-sub">三步完成，全程在浏览器中操作。</p>
          <ol className="steps">
            {steps.map((item) => (
              <li className="step" key={item.step}>
                <span className="step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AiAssistantCard />

      <section className="section cta-band">
        <div className="container cta-inner">
          <h2 className="section-title">准备好开始了吗？</h2>
          <p className="section-sub">免费版即可体验核心能力，随时可以升级。</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/pricing/">
              查看定价
            </Link>
            <Link className="button button-ghost" href="/about/">
              了解我们
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
