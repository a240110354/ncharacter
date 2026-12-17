import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — NCharacter",
  description: "Contact the NCharacter team.",
};

export default function ContactPage() {
  return (
    <main>
      <h1>Contact</h1>
      <p>
        Have a question about plans, your API key or your data? Send us a
        message and we will reply by email.
      </p>
      <p>
        Email: <strong>support@ncharacter.online</strong>
      </p>
      <h2>Message form</h2>
      <p>
        The form below is a placeholder — submission handling arrives in a
        later update. Until then, please email us directly.
      </p>
      <form aria-label="Contact form">
        <p>
          <label htmlFor="contact-name">Name</label>
          <br />
          <input id="contact-name" name="name" type="text" />
        </p>
        <p>
          <label htmlFor="contact-email">Email</label>
          <br />
          <input id="contact-email" name="email" type="email" />
        </p>
        <p>
          <label htmlFor="contact-message">Message</label>
          <br />
          <textarea id="contact-message" name="message" rows={5} />
        </p>
        <p>
          <button type="button" disabled>
            Send message (coming soon)
          </button>
        </p>
      </form>
    </main>
  );
}
