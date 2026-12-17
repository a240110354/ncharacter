import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "ncharacter pricing plans: a free Starter tier, a Pro plan for active creators, and custom Team pricing — all with no hidden fees.",
};

const plans = [
  {
    name: "Starter",
    price: "$0",
    cadence: "/ month",
    description: "For trying things out.",
    features: ["Basic character tools", "Community support", "1 project"],
  },
  {
    name: "Pro",
    price: "$12",
    cadence: "/ month",
    description: "For active creators.",
    features: [
      "All character tools",
      "Priority support",
      "Unlimited projects",
      "Early access features",
    ],
    featured: true,
  },
  {
    name: "Team",
    price: "Custom",
    cadence: "",
    description: "For studios and groups.",
    features: ["Everything in Pro", "Shared workspaces", "SSO and invoicing"],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="hero">
        <h1>Pricing</h1>
        <p className="hero-lede">
          Straightforward plans. No hidden fees, cancel anytime.
        </p>
      </section>

      <section aria-label="Plans">
        <div className="cards">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={plan.featured ? "card featured" : "card"}
            >
              <h2>{plan.name}</h2>
              <p className="price">
                <strong>{plan.price}</strong>
                {plan.cadence && <span className="muted"> {plan.cadence}</span>}
              </p>
              <p className="muted">{plan.description}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p>
          Not sure which plan fits? <Link href="/contact">Contact us</Link> and
          we&apos;ll help you choose.
        </p>
      </section>
    </>
  );
}
