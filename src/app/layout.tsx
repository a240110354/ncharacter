import type { Metadata } from "next";
import Link from "next/link";
import "../styles/site.css";

export const metadata: Metadata = {
  title: {
    default: "N 字符 · 让大模型成为你的文字助手",
    template: "%s · N 字符"
  },
  description:
    "N 字符（ncharacter.online）把大模型能力封装成简单好用的文本工具：改写、摘要、翻译、润色，一次点击完成。"
};

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/pricing/", label: "定价" },
  { href: "/about/", label: "关于" }
];

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">N</span>
              <span>字符</span>
            </Link>
            <nav className="site-nav" aria-label="主导航">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <p>© {new Date().getFullYear()} N 字符 · ncharacter.online</p>
            <nav className="footer-nav" aria-label="页脚导航">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
