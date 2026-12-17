import Link from "next/link";

const ctaLinks = [
  { href: "/pricing", label: "View pricing" },
  { href: "/contact", label: "Contact us" },
];

const highlights = [
  {
    title: "Design any persona",
    body: "Describe the personality, tone, and backstory of a character in plain language — no prompt engineering required.",
  },
  {
    title: "Chat in real time",
    body: "Conversations are powered by modern large language models, so replies stay consistent with each character you create.",
  },
  {
    title: "Use characters anywhere",
    body: "Bring your characters into stories, games, study sessions, or support workflows — all from one platform.",
  },
];

export default function Home() {
  return (
    <main>
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
          maxWidth: "44rem",
          padding: "3.5rem 0 2.5rem",
        }}
      >
        <h1 style={{ fontSize: "2.75rem", lineHeight: 1.15, margin: 0 }}>
          Bring AI characters to life
        </h1>
        <p style={{ fontSize: "1.15rem", margin: 0 }}>
          NCharacter is a character app powered by large language models.
          Design a character, give it a personality and a voice, then chat
          with it in real time — for storytelling, roleplay, learning, or a
          helpful assistant that is always available.
        </p>
      </section>

      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          paddingBottom: "2.5rem",
        }}
      >
        {ctaLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              display: "inline-block",
              padding: "0.65rem 1.4rem",
              border: "1px solid var(--color-accent)",
              borderRadius: "0.5rem",
            }}
          >
            {link.label}
          </Link>
        ))}
      </section>

      <section
        style={{
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
          paddingBottom: "3rem",
        }}
      >
        {highlights.map((item) => (
          <div
            key={item.title}
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "0.5rem",
              padding: "1.25rem",
            }}
          >
            <h2 style={{ fontSize: "1.1rem", margin: "0 0 0.5rem" }}>
              {item.title}
            </h2>
            <p style={{ margin: 0 }}>{item.body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
