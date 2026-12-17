import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — NCharacter",
  description: "About the NCharacter AI character platform.",
};

export default function AboutPage() {
  return (
    <main>
      <h1>About NCharacter</h1>
      <p>
        NCharacter is an AI character platform where you can create, customize
        and chat with your own characters, powered by the LLM provider and API
        key you choose.
      </p>
      <h2>Our approach</h2>
      <p>
        We keep things simple and transparent. You bring your own API key, we
        store it securely and use it only for your requests. Your characters
        and conversations stay in a closed loop with your account — nothing is
        shared or sold.
      </p>
      <h2>Get in touch</h2>
      <p>
        Questions, feedback or partnership ideas? Reach us through the contact
        page and we will get back to you.
      </p>
    </main>
  );
}
