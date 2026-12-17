import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About ncharacter: a small team building focused, reliable character tooling for creators, with clear pricing and direct support.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <h1>About ncharacter</h1>
        <p className="hero-lede">
          A small team building focused, reliable character tooling for
          creators.
        </p>
      </section>

      <section aria-labelledby="mission">
        <h2 id="mission">Our mission</h2>
        <p>
          Creative work deserves tools that stay out of the way. We build
          ncharacter to make character work — defining, refining, and keeping
          consistent — fast and dependable, without bloated feature lists or
          confusing plans.
        </p>
      </section>

      <section aria-labelledby="principles">
        <h2 id="principles">How we work</h2>
        <ul className="page-list">
          <li>Ship small, useful improvements continuously.</li>
          <li>Price clearly — what you see is what you pay.</li>
          <li>Answer every message from a real person.</li>
        </ul>
      </section>

      <section>
        <p>
          Want to talk to us? Head over to the <Link href="/contact">contact</Link>{" "}
          page, or check <Link href="/pricing">pricing</Link> to get started.
        </p>
      </section>
    </>
  );
}
