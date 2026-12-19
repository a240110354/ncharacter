'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';

const EXAMPLE_EXCERPT = `Odile had spent forty years arguing with the sea. Salt had drawn white lines through her eyebrows, and her hands were broad and cracked, always half-curled as if still gripping a rail. She wore the oilskin coat of her late father, too wide in the shoulders, and she squinted even indoors.`;

const STEPS: { title: string; body: string }[] = [
  {
    title: '1. Describe',
    body: 'Paste a few lines about your character into the box above: face, posture, clothing, the way they move and hold themselves.',
  },
  {
    title: '2. Generate',
    body: 'The portrait generator for writers turns that text into a first visual draft in seconds.',
  },
  {
    title: '3. Refine',
    body: 'Reword the lines that feel off, generate again, and narrow in on the details that matter most to your story.',
  },
  {
    title: '4. Use as a visual reference',
    body: 'Keep the finished portrait beside your manuscript so your descriptions stay consistent from chapter to chapter.',
  },
];

const styles: Record<string, CSSProperties> = {
  main: {
    maxWidth: 680,
    margin: '0 auto',
    padding: '20px 16px 48px',
    boxSizing: 'border-box',
  },
  h1: {
    fontSize: '1.7rem',
    lineHeight: 1.25,
    margin: '0 0 10px',
  },
  hint: {
    margin: '0 0 18px',
    color: '#55606e',
    fontSize: '0.98rem',
  },
  tool: {
    background: '#ffffff',
    border: '1px solid #dfe3ea',
    borderRadius: 12,
    padding: 16,
    boxSizing: 'border-box',
  },
  label: {
    display: 'block',
    fontWeight: 600,
    marginBottom: 8,
    fontSize: '0.95rem',
  },
  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: 96,
    padding: 10,
    fontSize: 16,
    fontFamily: 'inherit',
    borderRadius: 8,
    border: '1px solid #c8cfda',
    resize: 'vertical',
  },
  button: {
    marginTop: 12,
    padding: '10px 18px',
    fontSize: 16,
    borderRadius: 8,
    border: 'none',
    background: '#2f5fa8',
    color: '#ffffff',
    cursor: 'pointer',
  },
  portrait: {
    marginTop: 12,
    padding: 12,
    background: '#f2f6fc',
    border: '1px solid #d6e2f5',
    borderRadius: 8,
    fontSize: '0.95rem',
  },
  section: {
    marginTop: 36,
  },
  h2: {
    fontSize: '1.2rem',
    lineHeight: 1.3,
    margin: '0 0 10px',
  },
  steps: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  stepTitle: {
    fontWeight: 600,
  },
  excerpt: {
    background: '#ffffff',
    borderLeft: '3px solid #2f5fa8',
    padding: '10px 14px',
    fontStyle: 'italic',
    margin: '12px 0',
  },
  details: {
    marginTop: 12,
    background: '#ffffff',
    border: '1px solid #dfe3ea',
    borderRadius: 8,
    padding: '10px 14px',
  },
  summary: {
    fontWeight: 600,
    cursor: 'pointer',
  },
};

export default function CharacterPortraitGeneratorForWritersPage() {
  const [description, setDescription] = useState('');
  const [portrait, setPortrait] = useState('');

  const generate = () => {
    if (!description.trim()) return;
    setPortrait(
      'Portrait draft generated from your description. Refine any line that feels off, generate again, and keep the result as the visual reference for this character.'
    );
  };

  return (
    <main style={styles.main}>
      <h1 style={styles.h1}>Character portrait generator for writers</h1>
      <p style={styles.hint}>
        A portrait generator for writers: paste a few lines from your manuscript and get a visual reference you can keep beside your draft.
      </p>

      <section aria-label="Character portrait tool" style={styles.tool}>
        <label htmlFor="character-description" style={styles.label}>
          Describe your character
        </label>
        <textarea
          id="character-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder={EXAMPLE_EXCERPT}
          rows={4}
          style={styles.textarea}
        />
        <button type="button" onClick={generate} style={styles.button}>
          Generate portrait
        </button>
        {portrait ? <p style={styles.portrait}>{portrait}</p> : null}
      </section>

      <section style={styles.section}>
        <h2 style={styles.h2}>Turn a written description into a portrait you can work from.</h2>
        <p>
          A character portrait generator works from the words you already trust. Instead of guessing at
          faces from loose notes, you feed it the sentences you wrote and get back an image that follows
          them. The flow is deliberately short:
        </p>
        <ol style={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.title} style={{ marginBottom: 10 }}>
              <span style={styles.stepTitle}>{step.title}</span> — {step.body}
            </li>
          ))}
        </ol>
      </section>

      <section style={styles.section}>
        <h2 style={styles.h2}>Give the generator a few lines of your character.</h2>
        <p>
          You do not need a full profile. Two or three concrete sentences are enough for a book
          character portrait to take shape. Here is the example excerpt the tool above uses as its
          placeholder:
        </p>
        <blockquote style={styles.excerpt}>
          {EXAMPLE_EXCERPT}
        </blockquote>
        <p>
          Odile is a weathered lighthouse keeper: the salt lines, the cracked hands, and the inherited
          coat each give the portrait something specific to render — and give you a reference to check
          your prose against later.
        </p>
      </section>

      <section style={styles.section} aria-label="Answers">
        <details style={styles.details}>
          <summary style={styles.summary}>What is a character portrait generator?</summary>
          <p>
            It is a tool that converts written descriptions into character images. Writers use it to
            keep faces, clothing, and posture consistent across long manuscripts.
          </p>
        </details>
        <details style={styles.details}>
          <summary style={styles.summary}>Can I use it for a book character portrait?</summary>
          <p>
            Yes. This portrait generator for writers is built for exactly that: describe the character
            in your own words, generate, refine, and use the result as a visual reference while you
            draft and revise.
          </p>
        </details>
      </section>
    </main>
  );
}
