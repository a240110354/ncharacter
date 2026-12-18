import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "定价",
  description:
    "N 字符提供免费版、专业版与团队版三种方案，按月订阅，随时升级、降级或取消。"
};

type Plan = {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "免费版",
    price: "¥0",
    period: "/月",
    tagline: "先体验核心能力，无需付费。",
    features: [
      "每月 30 次 AI 文本处理",
      "基础改写与摘要",
      "单文档工作区",
      "社区支持"
    ]
  },
  {
    name: "专业版",
    price: "¥39",
    period: "/月",
    tagline: "适合每天与文字打交道的个人创作者。",
    featured: true,
    features: [
      "不限次数的 AI 文本处理（公平使用）",
      "高级改写、翻译与润色",
      "长文档支持，单篇最高 5 万字",
      "历史版本与一键导出",
      "邮件支持"
    ]
  },
  {
    name: "团队版",
    price: "¥199",
    period: "/月",
    tagline: "适合需要协作与统一管理的小团队。",
    features: [
      "包含专业版全部功能",
      "最多 10 个成员席位",
      "团队共享提示与素材库",
      "成员权限与用量统计",
      "优先支持"
    ]
  }
];

const faqs = [
  {
    question: "支持哪些付款方式？",
    answer: "支持主流银行卡与移动支付；团队版支持对公转账并提供发票。"
  },
  {
    question: "可以随时更换或取消订阅吗？",
    answer: "可以。升级立即生效并按差价补收，降级与取消在当前计费周期结束后生效，不收取违约金。"
  },
  {
    question: "免费版会一直免费吗？",
    answer: "会。免费版用于体验核心能力，我们承诺长期保留免费额度。"
  },
  {
    question: "AI 生成的内容版权归谁？",
    answer: "在服务条款允许的范围内，生成内容归使用者所有，我们不会将其用于模型训练。"
  }
];

export default function PricingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>定价</h1>
          <p className="page-lede">
            三种方案按月订阅，随时升级、降级或取消。所有方案都包含完整的站点功能，差异只在用量与协作能力。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="plans">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={plan.featured ? "plan plan-featured" : "plan"}
              >
                {plan.featured ? <p className="plan-badge">最受欢迎</p> : null}
                <h2>{plan.name}</h2>
                <p className="plan-tagline">{plan.tagline}</p>
                <p className="plan-price">
                  <span className="plan-amount">{plan.price}</span>
                  <span className="plan-period">{plan.period}</span>
                </p>
                <ul className="plan-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link
                  className={
                    plan.featured
                      ? "button button-primary plan-cta"
                      : "button button-ghost plan-cta"
                  }
                  href="/about/"
                >
                  咨询开通
                </Link>
              </article>
            ))}
          </div>
          <p className="plans-note">
            还在犹豫？先到<Link href="/">首页</Link>了解核心能力，或在首页直接体验在线 AI 助手。
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">常见问题</h2>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="back-home">
            还有其他疑问？欢迎<Link href="/about/">联系我们</Link>，或<Link href="/">返回首页</Link>再看看。
          </p>
        </div>
      </section>
    </>
  );
}
