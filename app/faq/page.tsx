import type { Metadata } from "next";
import Link from "next/link";

// FAQ（/faq）元信息占位：正式站线上 title/description 待线上核对后逐字替换。
export const metadata: Metadata = {
  title: "FAQ",
  description:
    "ncharacter.online FAQ 页占位描述，待与正式站线上元信息核对后替换。",
};

// FAQ 主结构占位区：按重建报告第 3 节列明的「常见问题问答」搭建骨架。
// 以下问答文案均为占位，不代表正式站线上内容，待线上逐字核对后原样替换。
export default function FaqPage() {
  return (
    <main>
      <section>
        <h1>FAQ</h1>
        <p>FAQ 页文案占位：待与正式站线上文案逐字核对后替换。</p>
      </section>
      <section>
        <h2>常见问题</h2>
        <dl>
          <dt>问题占位：待与正式站线上 FAQ 逐字核对后替换。</dt>
          <dd>答案占位：待与正式站线上 FAQ 逐字核对后替换。</dd>
        </dl>
      </section>
      <p>
        <Link href="/">返回首页</Link>
      </p>
    </main>
  );
}
