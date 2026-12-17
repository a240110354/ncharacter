import type { Metadata } from "next";
import Link from "next/link";

import LlmChat from "../components/llm-chat";

export const metadata: Metadata = {
  title: "Home",
  description:
    "ncharacter — concise AI-assisted character tooling for creators. See what we build, how pricing works, and how to reach us.",
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>ncharacter</h1>
        <p className="hero-lede">
          Concise AI-assisted character tooling for creators — consistent
          personas, fast iterations, everything in one place.
        </p>
        <div className="hero-actions">
          <Link href="/pricing" className="button primary">
            View pricing
          </Link>
          <Link href="/contact" className="button">
            Get in touch
          </Link>
        </div>
      </section>

      <section aria-labelledby="assistant">
        <h2 id="assistant">Try the assistant</h2>
        <p className="muted">
          Ask a question about ncharacter and the assistant answers right on
          this page.
        </p>
        <LlmChat />
      </section>

      <section aria-labelledby="what-we-do">
        <h2 id="what-we-do">What we do</h2>
        <div className="cards">
          <div className="card">
            <h3>Character tools</h3>
            <p>
              Define and refine characters with structured prompts and quick
              iteration loops.
            </p>
          </div>
          <div className="card">
            <h3>Simple pricing</h3>
            <p>
              Clear plans with no hidden tiers — see exactly what you pay for
              before you commit.
            </p>
          </div>
          <div className="card">
            <h3>Reachable team</h3>
            <p>
              Questions or feedback go straight to the people building the
              product.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="explore">
        <h2 id="explore">Explore the site</h2>
        <ul className="page-list">
          <li>
            <Link href="/pricing">Pricing</Link> — plans and what they include.
          </li>
          <li>
            <Link href="/about">About</Link> — who we are and what we value.
          </li>
          <li>
            <Link href="/contact">Contact</Link> — reach us directly.
          </li>
        </ul>
      </section>
    </>
  );
}
