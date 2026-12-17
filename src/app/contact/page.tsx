import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ncharacter: email us at hello@ncharacter.online for product questions, pricing help, or feedback — we reply to every message.",
};

export default function ContactPage() {
  return (
    <>
      <section className="hero">
        <h1>Contact</h1>
        <p className="hero-lede">
          Questions, feedback, or a pricing question — we read and reply to
          everything.
        </p>
      </section>

      <section aria-labelledby="ways-to-reach">
        <h2 id="ways-to-reach">Ways to reach us</h2>
        <ul className="page-list">
          <li>
            Email: <a href="mailto:hello@ncharacter.online">hello@ncharacter.online</a>
          </li>
          <li>
            Pricing questions: see <Link href="/pricing">plans</Link> first, then
            write to us.
          </li>
          <li>
            Product questions: check <Link href="/about">about</Link> for how we
            work.
          </li>
        </ul>
      </section>

      <section>
        <p>
          We aim to reply within one business day. For urgent issues, put
          &ldquo;urgent&rdquo; in the subject line.
        </p>
      </section>
    </>
  );
}
