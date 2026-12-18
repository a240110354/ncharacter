import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

// 全局元信息骨架：正式站的最终 title/description 待线上核对后逐项替换，
// 本处仅使用中立的域名占位值，不含任何统计代码。
export const metadata: Metadata = {
  metadataBase: new URL("https://ncharacter.online"),
  title: {
    default: "ncharacter.online",
    template: "%s | ncharacter.online",
  },
  description: "ncharacter.online",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
