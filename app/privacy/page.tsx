import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "隐私政策 | ncharacter.online",
  description: "输入文本的用途与保存方式、生成图片的处理与存储、第三方数据传输说明与删除请求方式。",
  alternates: {
    canonical: "https://ncharacter.online/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="container">
      <h1>隐私政策</h1>
      <p className="subtitle">我们尽量把数据留在你手里。以下是具体说明。</p>

      <section className="panel">
        <h2>输入文本的用途与保存</h2>
        <p>
          你输入的人物描述仅用于提取人物档案与生成图片。编辑后的档案数据保存在你浏览器的
          localStorage 中，不会自动上传到我们的服务器；清除浏览器数据或手动删除即可移除这些内容。
        </p>
      </section>

      <section className="panel">
        <h2>生成图片的处理与存储</h2>
        <p>
          每次生成时，图像请求会经由我们的后端调用第三方图像生成 API 完成。生成的图片会临时存储以便展示与下载，过期后自动删除；我们不会将生成图片用于训练或展示用途。
        </p>
      </section>

      <section className="panel">
        <h2>第三方数据传输</h2>
        <p>
          为完成出图，你的文本描述（仅必要部分）会传输给第三方图像生成 API 提供商处理。除此之外，我们不出售任何数据，也不与广告商共享你的信息。
        </p>
      </section>

      <section className="panel">
        <h2>删除请求</h2>
        <p>
          你可以随时通过邮件联系我们，请求删除与你账户关联的所有文本、图片与生成记录。我们会在收到请求后
          30 天内完成处理并回复确认。
        </p>
      </section>

      <footer className="footer">
        <Link href="/">返回首页</Link>
        <Link href="/pricing">定价</Link>
      </footer>
    </main>
  );
}
