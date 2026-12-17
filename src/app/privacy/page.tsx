import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — NCharacter",
  description: "How NCharacter handles your data and API key.",
};

export default function PrivacyPage() {
  return (
    <main>
      <h1>Privacy Policy</h1>
      <p>
        NCharacter is built as a closed loop: your data and credentials stay
        with your account and are never shared, sold, or pooled with other
        users.
      </p>

      <h2>Your API key</h2>
      <p>
        NCharacter does not provide a shared LLM key. You supply your own API
        key, which is stored securely on our servers using encrypted storage
        and is never displayed in full again after you save it. Your key is
        used exclusively to fulfill your own requests — it is never shared
        with other users, never used for other accounts, and never sent to any
        third party other than the model provider you chose.
      </p>

      <h2>Closed-loop data policy</h2>
      <ul>
        <li>
          Characters, conversations and settings you create belong only to your
          account.
        </li>
        <li>
          We do not sell or share your data with advertisers or data brokers.
        </li>
        <li>
          Prompts and responses are processed only to serve your request and
          are not used to train public models.
        </li>
        <li>
          You can delete your account and its data at any time by contacting us
          via the <strong>Contact</strong> page.
        </li>
      </ul>

      <h2>What we collect</h2>
      <p>
        We collect only what is needed to run your account: your email address,
        your securely stored API key, and the content you create on the
        platform. No payment card data is stored on NCharacter servers.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, we will update this page and notify account
        holders before any change takes effect.
      </p>
    </main>
  );
}
