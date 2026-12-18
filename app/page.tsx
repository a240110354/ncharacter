import type { Metadata } from "next";
import Link from "next/link";

// 首页（/）元信息占位：正式站线上 title/description 待线上核对后逐字替换。
export const metadata: Metadata = {
  title: "首页",
  description:
    "ncharacter.online 首页占位描述，待与正式站线上元信息核对后替换。",
};

// 首页主结构占位区：按重建报告第 3 节列明的「站点名称与主文案、主要入口链接」搭建骨架。
// 以下中文文案均为占位，不代表正式站线上内容，待线上逐字核对后原样替换。
export default function HomePage() {
  return (
    <main>
      <section>
        <h1>ncharacter.online</h1>
        <p>首页主文案占位：待与正式站线上文案逐字核对后替换。</p>
      </section>
      <nav aria-label="主要入口">
        <ul>
          <li>
            <Link href="/features">功能说明</Link>
          </li>
          <li>
            <Link href="/faq">FAQ</Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
