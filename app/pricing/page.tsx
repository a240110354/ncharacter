import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "定价 | ncharacter.online",
  description: "人物档案生成服务的免费范围、付费档位价格与计费、退款说明。",
  alternates: {
    canonical: "https://ncharacter.online/pricing",
  },
};

export default function PricingPage() {
  return (
    <main className="container">
      <h1>定价</h1>
      <p className="subtitle">免费试用，按需升级。所有价格均为人民币含税价。</p>

      <section className="panel">
        <h2>免费范围</h2>
        <p>
          免费账户可完整使用人物档案提取、原文引证、档案编辑与锁定、肖像出图与
          PNG 角色卡下载等核心功能，每日生成次数有限制。
        </p>
        <ul>
          <li>每日 5 次肖像生成</li>
          <li>标准分辨率出图与角色卡下载</li>
          <li>档案数据保存在本地浏览器（localStorage）</li>
        </ul>
      </section>

      <section className="panel">
        <h2>付费档位</h2>
        <p>
          <strong>标准版：¥29 / 月</strong> — 每日 50 次生成，高分辨率出图，无限角色卡下载。
        </p>
        <p>
          <strong>专业版：¥99 / 月</strong> — 不限次数生成，最高分辨率，优先队列与邮件支持。
        </p>
      </section>

      <section className="panel">
        <h2>计费与退款</h2>
        <p>
          订阅按月计费，支付成功后即时生效，可随时在账户设置中取消，取消后服务持续至当前计费周期结束。如对扣费有疑问或申请退款，请在购买后
          7 天内通过邮件联系我们，我们会按实际使用情况处理。
        </p>
      </section>

      <footer className="footer">
        <Link href="/">返回首页</Link>
        <Link href="/privacy">隐私政策</Link>
      </footer>
    </main>
  );
}
