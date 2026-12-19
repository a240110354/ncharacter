"use client";

import { useRef, useState } from "react";

function CharacterArt() {
  return (
    <svg
      className="hero__art-svg"
      viewBox="0 0 320 320"
      role="img"
      aria-label="书籍角色插画：从打开的书本里探出的戴圆眼镜的角色"
    >
      <circle cx="160" cy="164" r="132" fill="#FFF4D6" />
      <g fill="#F49F0A">
        <circle cx="52" cy="96" r="6" />
        <circle cx="268" cy="118" r="5" />
        <circle cx="238" cy="62" r="4" />
        <circle cx="84" cy="236" r="5" />
      </g>
      <circle cx="160" cy="126" r="44" fill="#5B4636" />
      <circle cx="160" cy="140" r="38" fill="#FFD9B3" />
      <g
        fill="#FFFFFF"
        fillOpacity="0.9"
        stroke="#2B2118"
        strokeWidth="4"
      >
        <circle cx="146" cy="142" r="11" />
        <circle cx="174" cy="142" r="11" />
      </g>
      <path
        d="M157 142 h6"
        stroke="#2B2118"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M150 166 q10 8 20 0"
        fill="none"
        stroke="#2B2118"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M64 224 L160 242 L256 224 L256 254 L160 272 L64 254 Z"
        fill="#FFFFFF"
        stroke="#E4D2A8"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M160 242 L160 272" stroke="#E4D2A8" strokeWidth="3" />
      <g stroke="#F0E3C4" strokeWidth="4" strokeLinecap="round">
        <path d="M86 238 L138 249" fill="none" />
        <path d="M182 249 L234 238" fill="none" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  const [description, setDescription] = useState("");
  const [hint, setHint] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  function handleStartGenerate() {
    const trimmed = description.trim();
    if (!trimmed) {
      setHint("请先输入角色描述，再点击开始生成");
      textareaRef.current?.focus();
      return;
    }
    setHint(`已收到角色描述：「${trimmed}」，开始生成角色`);
  }

  return (
    <main className="hero">
      <div className="hero__inner">
        <section className="hero__copy">
          <p className="hero__badge">AI 书籍角色生成器</p>
          <h1 className="hero__title">
            把书里的角色
            <br />
            一句话生成出来
          </h1>
          <p className="hero__subtitle">
            输入你想象中的角色描述，一键生成属于你的书籍角色。
          </p>
          <form
            className="hero__form"
            onSubmit={(event) => {
              event.preventDefault();
              handleStartGenerate();
            }}
          >
            <label className="hero__label" htmlFor="character-description">
              角色描述
            </label>
            <textarea
              id="character-description"
              ref={textareaRef}
              className="hero__textarea"
              rows={4}
              value={description}
              placeholder="例如：一位住在旧书店里的魔法师，戴着圆眼镜，总抱着一本会发光的书。"
              onChange={(event) => {
                setDescription(event.target.value);
                if (hint) {
                  setHint("");
                }
              }}
            />
            <button type="submit" className="hero__button">
              开始生成
            </button>
            {hint ? <p className="hero__hint">{hint}</p> : null}
          </form>
        </section>
        <figure className="hero__art">
          <CharacterArt />
        </figure>
      </div>
    </main>
  );
}
