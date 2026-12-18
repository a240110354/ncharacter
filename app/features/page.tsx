import type { Metadata } from "next";
import Link from "next/link";

// 功能说明（/features）元信息占位：正式站线上 title/description 待线上核对后逐字替换。
export const metadata: Metadata = {
  title: "功能说明",
  description:
    "ncharacter.online 功能说明页占位描述，待与正式站线上元信息核对后替换。",
};

// 功能说明主结构占位区：按重建报告第 3 节列明的「功能列表与说明文案」搭建骨架。
// 以下中文文案均为占位，不代表正式站线上内容，待线上逐字核对后原样替换。
export default function FeaturesPage() {
  return (
    <main>
      <section>
        <h1>功能说明</h1>
        <p>功能说明页文案占位：待与正式站线上文案逐字核对后替换。</p>
      </section>
      <section>
        <h2>功能列表</h2>
        <ul>
          <li>功能条目占位：待与正式站线上功能列表逐字核对后替换。</li>
        </ul>
      </section>
      <p>
        <Link href="/">返回首页</Link>
      </p>
    </main>
  );
}
