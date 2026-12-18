import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "关于",
  description:
    "了解 N 字符的使命、原则与联系方式。我们相信好的文字工具应该让人专注于表达本身。"
};

const values = [
  {
    title: "简单好用",
    description: "工具应该一打开就会用，而不是让人先学习一小时。"
  },
  {
    title: "透明定价",
    description: "价格、额度和限制都写在明面上，没有隐藏收费。"
  },
  {
    title: "隐私优先",
    description: "文本仅用于当次处理，不做二次存储，也不用于模型训练。"
  }
];

const milestones = [
  { year: "2023", text: "项目启动，最初只是团队内部使用的文本改写小工具。" },
  { year: "2024", text: "接入主流大模型能力，正式以 N 字符的名字对外发布。" },
  { year: "2025", text: "上线定价与团队协作能力，服务越来越多的个人创作者与团队。" }
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>关于 N 字符</h1>
          <p className="page-lede">
            我们相信，好的文字工具应该让人专注于表达本身，而不是与格式、措辞和提示词搏斗。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">我们的使命</h2>
          <p className="prose">
            N 字符诞生于一个简单的观察：大多数人在写作上花费的时间，远多于他们真正想表达的内容量。大模型让快速生成文字成为可能，但直接使用大模型仍然门槛不低。我们把常用的文字场景封装成一键操作，让大模型安静地做背景里的助手。
          </p>

          <h2 className="section-title">我们坚持的原则</h2>
          <div className="grid grid-3">
            {values.map((value) => (
              <article className="card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>

          <h2 className="section-title">发展历程</h2>
          <ul className="timeline">
            {milestones.map((item) => (
              <li key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>

          <h2 className="section-title">联系我们</h2>
          <p className="prose">
            产品建议、合作洽谈或只是打个招呼，都欢迎写信到
            <a href="mailto:hello@ncharacter.online">hello@ncharacter.online</a>。
          </p>

          <p className="back-home">
            <Link className="button button-primary" href="/">
              返回首页
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
