import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "96px 24px 120px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", lineHeight: 1.2, margin: "0 0 16px" }}>
        NCharacter · AI 书籍角色生成器
      </h1>
      <p style={{ fontSize: "1.125rem", lineHeight: 1.8, margin: "0 0 32px" }}>
        把你喜欢的书籍变成可用的角色：粘贴章节文本或输入书名，AI
        会自动提取人物的性格、经历与关系，生成结构化的角色卡，写作、剧本与游戏设定都可以直接取用。
      </p>
      <Link
        href="/generator"
        style={{
          display: "inline-block",
          padding: "12px 28px",
          borderRadius: 9999,
          background: "#1c1917",
          color: "#faf9f7",
          textDecoration: "none",
          fontSize: "1rem",
        }}
      >
        打开 AI 书籍角色生成器 →
      </Link>
    </main>
  );
}
