import type { Metadata } from "next";
import CharacterTool from "./CharacterTool";
import {
  faq,
  inputGuidance,
  pageMeta,
  portraitDirections,
  promptVsProfile,
  sections,
  workedExample,
} from "../../content/pages/ai-book-character-generator";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description,
};

const guidanceHeadings = {
  good: "这样的句子，工具能直接收进档案",
  weak: "这样的句子，工具不会替你补",
};

const contrastHeadings = {
  profile: "角色档案：长期资产",
  prompt: "通用 AI 绘图提示词：一次性消耗品",
};

function WorkedExample() {
  return (
    <div>
      <figure className="example-passage">
        <figcaption>{workedExample.passageLabel}</figcaption>
        <blockquote>{workedExample.passage}</blockquote>
      </figure>
      <h3>核对原句后，整理成这份角色档案</h3>
      <p>下面展示的是人工精简后的字段和对应原文片段。工具初次填入的是完整匹配句，同一句可能出现在多个字段中。</p>
      <p lang="en">The passage does not give the woman a name or describe her overall disposition. Leave those two fields blank. For the other six fields, keep the details you could point to in the text: early thirties, fine lines and a scar at the left eyebrow, a loose bun, a faded navy shirt and scarf, a chipped tin lunchbox, and a quick walk with shoulders angled forward.</p>
      <ul className="trait-list">
        {workedExample.traits.map((trait) => (
          <li key={trait.trait}>
            <strong>{trait.trait}</strong>
            <span className="trait-quote">「{trait.quote}」</span>
            <span className="trait-derivation">{trait.derivation}</span>
          </li>
        ))}
      </ul>
      <ol className="step-list">
        {workedExample.steps.map((step) => (
          <li key={step.step}>
            <strong>{step.step}</strong>
            <span> {step.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function EvidenceVsInference() {
  return (
    <div className="guidance-grid">
      <div className="evidence-card">
        <h3>证据的样子</h3>
        <blockquote>「三十出头的年纪，眼角已经有了细纹」</blockquote>
        <p>档案条目由这句原文直接支撑，不需要额外解释，也不需要工具替你补全。</p>
      </div>
      <div className="evidence-card">
        <h3>推断的样子</h3>
        <blockquote>「她走路很快，肩膀微微前倾，像是习惯了赶路的人」</blockquote>
        <p>前半句是可见的动作；“习惯了赶路”是推断。因为原句含有“像是”，提取结果会给整句加上推断标记。可以在档案中只保留动作，原句仍留在出处列表里。</p>
      </div>
    </div>
  );
}

function InputGuidance() {
  return (
    <div className="guidance-grid">
      <div>
        <h3>{guidanceHeadings.good}</h3>
        <ul>
          {inputGuidance.good.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3>{guidanceHeadings.weak}</h3>
        <ul>
          {inputGuidance.weak.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PortraitDirections() {
  return (
    <div className="direction-grid">
      {portraitDirections.map((direction) => (
        <article key={direction.name} className="direction-card">
          <h3>{direction.name}</h3>
          <p>{direction.bestFor}</p>
          <p className="prompt-sketch">
            <span>提示词示意：</span>
            {direction.promptSketch}
          </p>
        </article>
      ))}
    </div>
  );
}

function PromptVsProfile() {
  return (
    <div>
      <div className="guidance-grid">
        <div>
          <h3>{contrastHeadings.profile}</h3>
          <ul>
            {promptVsProfile.profilePoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{contrastHeadings.prompt}</h3>
          <ul>
            {promptVsProfile.promptPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
      <p>
        <strong>{promptVsProfile.conclusion}</strong>
      </p>
    </div>
  );
}

function Faq() {
  return (
    <div className="faq-list">
      {faq.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </div>
  );
}

function SectionBody({ id }: { id: string }) {
  switch (id) {
    case "tool":
      return <CharacterTool />;
    case "worked-example":
      return <WorkedExample />;
    case "input-guidance":
      return <InputGuidance />;
    case "evidence-vs-inference":
      return <EvidenceVsInference />;
    case "portrait-directions":
      return <PortraitDirections />;
    case "prompt-vs-profile":
      return <PromptVsProfile />;
    case "faq":
      return <Faq />;
    case "cta":
      return (
        <p className="cta-link">
          <a href="#tool">回到角色生成工具 · Paste your passage ↑</a>
        </p>
      );
    default:
      return null;
  }
}

export default function AiBookCharacterGeneratorPage() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="page-kicker">Character profiles for fiction writers</p>
        <h1 lang="en">{pageMeta.title}</h1>
        <p className="page-tagline" lang="en">
          Paste a passage, check each appearance trait against its source, and edit your character profile. Compare four portrait prompts and download your character sheet.
        </p>
      </header>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="section">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} lang={/^[A-Za-z]/.test(paragraph) ? "en" : undefined}>{paragraph}</p>
          ))}
          <SectionBody id={section.id} />
        </section>
      ))}
      <footer className="page-footer">
        <p>工具在你的浏览器里运行：粘贴的原文只留在本页，不会上传到任何服务器。</p>
      </footer>
    </main>
  );
}
