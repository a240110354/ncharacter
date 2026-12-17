import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing — NCharacter",
  description: "NCharacter plan tiers and owner-key usage.",
};

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "/ month",
    features: [
      "Create and browse characters",
      "Bring your own API key",
      "Community support",
    ],
  },
  {
    name: "Creator",
    price: "$9",
    period: "/ month",
    features: [
      "Everything in Free",
      "Unlimited saved characters",
      "Priority feature requests",
      "Email support",
    ],
  },
  {
    name: "Studio",
    price: "$29",
    period: "/ month",
    features: [
      "Everything in Creator",
      "Team workspaces",
      "Shared character libraries",
      "Priority support",
    ],
  },
];

export default function PricingPage() {
  return (
    <main>
      <h1>Pricing</h1>
      <p>
        Simple plans for everyone. All LLM usage runs through your own API key:
        NCharacter never routes requests through a shared key, so you stay in
        control of your model costs at every tier.
      </p>
      <section className="pricing-tiers">
        {tiers.map((tier) => (
          <article key={tier.name}>
            <h2>{tier.name}</h2>
            <p>
              <strong>{tier.price}</strong>
              {tier.period}
            </p>
            <ul>
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <h2>Owner-key usage</h2>
      <p>
        You supply your own LLM API key, which is stored securely on our
        servers and used only for your requests. We never bill model usage on
        our side and never share your key with other accounts. See our{" "}
        <Link href="/privacy">privacy policy</Link> for details on key
        handling.
      </p>
    </main>
  );
}
