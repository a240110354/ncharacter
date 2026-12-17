import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero not-found">
      <h1>404 — Page not found</h1>
      <p className="hero-lede">
        The page you were looking for doesn&apos;t exist or has moved.
      </p>
      <div className="hero-actions">
        <Link href="/" className="button primary">
          Back to home
        </Link>
        <Link href="/pricing" className="button">
          View pricing
        </Link>
        <Link href="/contact" className="button">
          Contact us
        </Link>
      </div>
    </section>
  );
}
