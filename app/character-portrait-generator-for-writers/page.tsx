import type { CSSProperties } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Character Portrait Generator for Writers",
  description:
    "Capture one character in a single reusable brief: identity, exterior details, interior drives, voice, and continuity anchors for your manuscript.",
};

const styles: Record<string, CSSProperties> = {
  page: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "16px",
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    lineHeight: 1.6,
    color: "#1f2430",
  },
  heading: {
    fontSize: "clamp(1.4rem, 4vw, 2rem)",
    lineHeight: 1.25,
    margin: "0 0 8px",
  },
  intro: {
    margin: "0 0 16px",
    color: "#4a5160",
  },
  section: {
    margin: "0 0 24px",
  },
  sectionHeading: {
    fontSize: "1.25rem",
    lineHeight: 1.3,
    margin: "0 0 8px",
  },
  label: {
    display: "block",
    fontWeight: 600,
    marginBottom: "6px",
  },
  textarea: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    minHeight: "112px",
    padding: "10px 12px",
    fontSize: "1rem",
    fontFamily: "inherit",
    lineHeight: 1.5,
    color: "#1f2430",
    backgroundColor: "#ffffff",
    border: "1px solid #c9ced9",
    borderRadius: "8px",
    resize: "vertical",
  },
  hint: {
    margin: "8px 0 0",
    fontSize: "0.9rem",
    color: "#4a5160",
  },
  list: {
    margin: "0",
    paddingLeft: "20px",
  },
  crossLink: {
    margin: "0 0 24px",
  },
  footer: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "12px 16px 24px",
    borderTop: "1px solid #e3e6ec",
  },
  footerText: {
    margin: 0,
    fontSize: "0.9rem",
    color: "#4a5160",
  },
};

export default function CharacterPortraitGeneratorForWritersPage() {
  return (
    <>
      <main style={styles.page}>
        <h1 style={styles.heading}>Character Portrait Generator for Writers</h1>
        <p style={styles.intro}>
          Enter your character notes in the tool, then use the portrait
          checklist below to keep every chapter consistent.
        </p>
        <section style={styles.section} aria-labelledby="portrait-tool-heading">
          <h2 id="portrait-tool-heading" style={styles.sectionHeading}>
            Character portrait input
          </h2>
          <label htmlFor="character-notes" style={styles.label}>
            Character notes (name, role, traits, appearance)
          </label>
          <textarea
            id="character-notes"
            name="character-notes"
            rows={4}
            placeholder="e.g. Mira, 34, lighthouse keeper, guarded, salt-grey eyes, burn scar on the left wrist"
            style={styles.textarea}
          />
          <p style={styles.hint}>
            The checklist sits below the tool, so this input stays visible on
            phones and desktops.
          </p>
        </section>
        <section
          style={styles.section}
          aria-labelledby="portrait-answer-heading"
        >
          <h2 id="portrait-answer-heading" style={styles.sectionHeading}>
            What a strong character portrait answers
          </h2>
          <ol style={styles.list}>
            <li>
              <strong>Identity:</strong> name, age, story role, and the one-line
              hook that makes the character easy to remember.
            </li>
            <li>
              <strong>Exterior:</strong> build, posture, clothing, and two or
              three repeatable visual details you never contradict.
            </li>
            <li>
              <strong>Interior:</strong> the want, the fear, the old wound, and
              the value they defend even when it costs them.
            </li>
            <li>
              <strong>Voice:</strong> vocabulary, rhythm, and the things they
              would never say out loud.
            </li>
            <li>
              <strong>Continuity anchors:</strong> scars, habits, and signature
              props you can reuse across chapters.
            </li>
          </ol>
        </section>
        <p style={styles.crossLink}>
          <a href="/ai-book-character-generator">ai book character generator</a>
        </p>
      </main>
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          ncharacter.online · character tools for writers
        </p>
      </footer>
    </>
  );
}
