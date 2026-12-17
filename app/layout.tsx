import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 小说角色生成器",
  description:
    "粘贴一段人物描写，生成可编辑的角色档案、四张肖像方向提示词和可下载的角色设定表。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
