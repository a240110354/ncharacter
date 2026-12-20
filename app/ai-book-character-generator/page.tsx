import type { CSSProperties } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Book Character Generator",
  description:
    "Generate book-ready characters with backstory, motivation, and flaws: describe the cast you need and shape it into draftable profiles.",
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

export default function AiBookCharacterGeneratorPage() {
  return (
    <>
      <main style={styles.page}>
        <h1 style={styles.heading}>AI Book Character Generator</h1>
        <p style={styles.intro}>
          Describe the character you need in the tool, then shape the idea with
          the checklist below.
        </p>
        <section
          style={styles.section}
          aria-labelledby="generator-tool-heading"
        >
          <h2 id="generator-tool-heading" style={styles.sectionHeading}>
            Character generator input
          </h2>
          <label htmlFor="character-brief" style={styles.label}>
            Your premise or character brief
          </label>
          <textarea
            id="character-brief"
            name="character-brief"
            rows={4}
            placeholder="e.g. A disgraced chess prodigy returns to the circuit to confront the coach who ended her career"
            style={styles.textarea}
          />
          <p style={styles.hint}>
            The checklist sits below the tool, so this input stays visible on
            phones and desktops.
          </p>
        </section>
        <section
          style={styles.section}
          aria-labelledby="generator-answer-heading"
        >
          <h2 id="generator-answer-heading" style={styles.sectionHeading}>
            What a usable book character needs
          </h2>
          <ol style={styles.list}>
            <li>
              <strong>Premise fit:</strong> the role the character plays in the
              plot and the pressure the story puts on them.
            </li>
            <li>
              <strong>Backstory:</strong> one formative event that explains
              current behavior without excusing it.
            </li>
            <li>
              <strong>Motivation:</strong> the external goal, the internal
              need, and what they will sacrifice to chase both.
            </li>
            <li>
              <strong>Flaws and contradictions:</strong> a trait that helps them
              in one scene and hurts them in another.
            </li>
            <li>
              <strong>Voice and tags:</strong> a speech pattern plus one
              physical tag readers can track through the book.
            </li>
          </ol>
        </section>
        <p style={styles.crossLink}>
          <a href="/character-portrait-generator-for-writers">
            character portrait generator for writers
          </a>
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
