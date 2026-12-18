/**
 * Copy module — /ai-book-character-generator
 *
 * Single source of truth for the reworked "book character generator" page.
 * Eight sections, in the required order, all headings unique to this page.
 * No price, paywall or upgrade copy appears anywhere in this module:
 * the page hands visitors to the site's own on-page tool.
 */

export interface TraitEvidence {
  /** Short trait label as it appears in the character profile. */
  trait: string;
  /** Exact quote lifted from the source passage. */
  quote: string;
  /** How the trait was derived: direct quote, or quote + stated inference. */
  derivation: string;
}

export interface ExampleStep {
  step: string;
  detail: string;
}

export interface PortraitDirection {
  name: string;
  bestFor: string;
  promptSketch: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Section {
  id: string;
  heading: string;
  paragraphs: string[];
}

export const pageMeta = {
  title: "AI Book Character Generator: From Passage to Profile",
  description:
    "AI book character generator: paste a passage, check each trait against its source quote, compare four portrait prompts, download your character sheet.",
} as const;

export const toolCopy = {
  heading: "角色生成工具",
  intro:
    "粘贴一段中文或英文人物描写，或填入示例。核对引文、编辑档案，再比较四种肖像提示词。This book character creator runs entirely in your browser: paste a passage, check the quotes against the source, edit the profile, then compare the four portrait prompts.",
  passageLabel: "粘贴一段人物描写 · Character passage",
  passagePlaceholder:
    "例如：她站在码头的风里，三十岁上下，左眉有一道浅浅的旧疤，洗得发白的蓝布衫袖口磨出了毛边……",
  extractButton: "提取外貌特征 · Extract traits",
  extractHint:
    "按句匹配外貌关键词，保留原文引文。含推测用语的句子会标记为推断。",
  evidenceLabel: "直接引文",
  inferenceLabel: "推断",
  profileLabel: "角色档案（可直接编辑）· Editable profile",
  profileHint: "将原句精简为设定，缺少依据的字段可以留空。手动修改不会改变引文；更换段落时会保留手动编辑的非空字段，请核对是否仍适用。",
  profileFields: {
    name: "姓名 / 称呼",
    age: "年龄段",
    face: "面部特征",
    hair: "发型发色",
    clothing: "衣着",
    build: "身形姿态",
    accessories: "随身物件",
    vibe: "整体气质",
  } as const,
  directionsLabel: "对比四种肖像提示词",
  compareHint:
    "比较同一份档案生成的四段肖像提示词。修改档案后，相关提示词会同步更新；本页不直接绘制图片。",
  downloadButton: "下载角色设定表 · Markdown",
  emptyPassage: "请先粘贴一段人物描写，或点击“填入示例原文”，再提取外貌特征。 Paste a passage or load the example first.",
  emptyState:
    "还没有提取结果。粘贴一段描写后点“提取外貌特征”，这里会逐条列出特征和原文出处。",
} as const;

export const workedExample = {
  passageLabel: "示例原文 · Worked example",
  passage:
    "码头上风大，她把围巾又紧了紧。三十出头的年纪，眼角已经有了细纹，左眉尾一道浅浅的旧疤，笑起来的时候那道疤会跟着动。头发在脑后挽成一个松垮的髻，几缕碎发被风吹得贴在脸上。一件洗得发白的藏青布衫，袖口磨出了毛边，手里攥着一个掉漆的铁皮饭盒。她走路很快，肩膀微微前倾，像是习惯了赶路的人。",
  traits: [
    {
      trait: "年龄段：三十出头",
      quote: "三十出头的年纪，眼角已经有了细纹",
      derivation: "直接引用原文，无需推断。",
    },
    {
      trait: "面部：眼角细纹，左眉尾浅疤随笑容牵动",
      quote: "眼角已经有了细纹，左眉尾一道浅浅的旧疤，笑起来的时候那道疤会跟着动",
      derivation: "直接引用原文，并保留了“笑起来会动”这个动态细节。",
    },
    {
      trait: "发型：脑后松垮的髻，碎发贴脸",
      quote: "头发在脑后挽成一个松垮的髻，几缕碎发被风吹得贴在脸上",
      derivation: "直接引用原文；“贴在脸”发生在风里，出肖像时可作为场景光效提示。",
    },
    {
      trait: "衣着：洗得发白的藏青布衫，袖口毛边",
      quote: "一件洗得发白的藏青布衫，袖口磨出了毛边",
      derivation: "颜色和磨损程度都有原文依据。还可以把第一句中的围巾补进衣着字段；衣服穿了多久并未写明。",
    },
    {
      trait: "随身物件：掉漆的铁皮饭盒",
      quote: "手里攥着一个掉漆的铁皮饭盒",
      derivation: "“攥”描述了此刻的持握动作，原文没有说明她握了多久。",
    },
    {
      trait: "体态：走路快，肩膀微微前倾",
      quote: "她走路很快，肩膀微微前倾，像是习惯了赶路的人",
      derivation: "走路快、肩膀前倾是可见的动作。“习惯了赶路”是叙述者的推断，因此这份精简档案只保留动作，完整原句仍可在出处列表中查到。",
    },
  ] as TraitEvidence[],
  steps: [
    {
      step: "1. 粘贴原文",
      detail: "把上面这段描写原样粘进输入框，不做任何改写——改写会破坏后面的出处对照。",
    },
    {
      step: "2. 逐条提取",
      detail: "工具按句匹配字段。示例中，年龄和面部共用一句，衣着和随身物件也共用一句；每条匹配都保留完整原句。",
    },
    {
      step: "3. 区分证据与推断",
      detail: "“像是”会让整句在提取结果和自动填入的档案中标为推断。核对后，可以把体态字段改成“走路快，肩膀微微前倾”，去掉未经证实的习惯描述。",
    },
    {
      step: "4. 编辑成档案",
      detail: "把自动填入的原句精简为上面的六个字段，衣着还可保留围巾。姓名和整体气质没有明确依据，可以留空。",
    },
    {
      step: "5. 比较四个方向",
      detail: "对照四段提示词：想强调袖口毛边，先看写实肖像；想表现眉尾旧疤随笑容牵动，先看情绪特写。",
    },
    {
      step: "6. 下载设定表",
      detail: "整份档案连同每条出处一起导出成一份角色设定表，跟着你的稿子走。",
    },
  ] as ExampleStep[],
} as const;

export const inputGuidance = {
  good: [
    "有具体名词的句子：布衫、饭盒、旧疤——工具可以直接把它们收进档案。",
    "带动作的描写：“攥着饭盒”“走路很快”比“她很坚强”能出更多的图像信息。",
    "一处对比或反差：洗得发白的布衫配一个旧疤，比两个孤立的形容词更像一个人。",
    "一次聚焦一个人物，用句号分开不同细节。工具按句匹配关键词，不会自动判断代词属于哪个角色。",
  ],
  weak: [
    "纯情绪词：“悲伤”“倔强”没有对应的外貌线索，工具不会替你编造。",
    "排比式的空形容：“美丽、优雅、大气”——每一条都无法回指到一个具体画面。",
    "间接转述：“大家都说她好看”——这是别人的评价，不是角色本人的样子。",
  ],
} as const;

export const portraitDirections: PortraitDirection[] = [
  {
    name: "写实肖像",
    bestFor:
      "你想要一张“这就是这个人”的照片感图像：清晰的面部、可信的光线、克制的背景。原文里的材质词（发白、毛边、掉漆）在这个方向下最容易被表达。",
    promptSketch:
      "结合年龄、面部、发型、衣着、随身物件和气质，采用自然光与简洁背景。想突出磨损感，就在衣着字段保留袖口毛边的描写。",
  },
  {
    name: "线稿 / 概念草图",
    bestFor:
      "你还在定角色，不想被某个具体长相锁死。草图方向只保留轮廓信息：发髻的位置、疤痕的走向、肩膀前倾的姿态线。",
    promptSketch:
      "使用面部、发型和身形姿态三个字段。想看清轮廓，可以先把这几个字段精简成疤的位置、发髻形状和肩膀的倾斜角度。",
  },
  {
    name: "时代 / 场景插画",
    bestFor:
      "原文自带场景时（码头、风、饭盒），这个方向把角色放进她本来的环境里，用场景烘托身份感。",
    promptSketch:
      "优先使用年龄、体态、衣着和随身物件。若场景很重要，在相关字段中保留码头和风的描写，避免精简时删掉环境线索。",
  },
  {
    name: "情绪特写",
    bestFor:
      "你想强调某个瞬间的表情动态——比如“笑起来那道疤会跟着动”。特写方向放大面部线索，其余信息退到景深之外。",
    promptSketch:
      "结合面部、发型和整体气质字段，在面部字段保留“笑起来那道疤会跟着动”，让表情变化成为特写的重点。",
  },
];

export const promptVsProfile = {
  profilePoints: [
    "角色档案供你反复修改。自动提取的线索可在出处列表中核对；手写补充的设定不会自动获得原文依据。",
    "设定表保留提取时的推断标记，方便审稿时区分原文描述与需要复核的语句。",
    "换一个肖像方向时，档案不用重写，只需要按方向重新拼装提示词。",
  ],
  promptPoints: [
    "AI 绘图提示词是给模型读的一串指令，只为一次生成服务。",
    "提示词里塞进太多档案细节会互相稀释；正确做法是从档案里挑当下方向需要的子集。",
    "提示词丢失了出处——你无法再从一张成图回溯“这个疤来自原文哪一句”。",
  ],
  conclusion:
    "所以这个页面给你的是档案，提示词只是从档案派生的临时产物。先有档案，四个方向的提示词都从这里长出来。",
} as const;

export const faq: FaqItem[] = [
  {
    question: "How does this AI book character generator use my passage?",
    answer:
      "It matches appearance keywords in your sentences and places each matching sentence beside its profile field. You can check the quotations, edit the profile and compare four portrait prompts. It does not invent a biography or draw an image. That evidence-first flow is what sets it apart from a generic AI novel character generator that fills in invented details for you.",
  },
  {
    question: "能处理中文和英文小说里的描写吗？",
    answer:
      "能。工具在浏览器中按中英文关键词逐句匹配，识别衣着、疤痕、动作和随身物件等常见线索。出处保留输入语言，不会翻译句子。隐喻、罕见词和人物指代需要你自己核对。 In other words, this novel character generator treats your draft as source evidence rather than raw material to rewrite.",
  },
  {
    question: "需要会写绘图提示词吗？",
    answer:
      "不需要。粘贴普通的人物描写，核对提取结果后，工具会按档案字段自动组合四段可复制的肖像提示词。这里提供的是文字方向，不是四张生成图片。 You can copy any of the four text prompts after editing the profile. The prompt instructions are in Chinese, and quoted details stay in the language you supplied.",
  },
  {
    question: "修改角色档案会改变原文出处吗？",
    answer:
      "不会。你可以修改每个档案字段，使用该字段的肖像提示词会同步更新。下载的设定表会分别保留编辑后的档案和提取时的原文引用。手动添加的设定不会自动获得出处。",
  },
  {
    question: "一段描写太短，提取不出几条特征怎么办？",
    answer:
      "没有最低特征数量要求。可以先保留已有线索，让缺少依据的字段留空。也可以补充包含衣物、五官或动作的原句，再重新提取。工具会保留手动填写的非空字段，换人物时请先清除不再适用的内容。 If nothing matches, try a sentence with a concrete word such as hair, scar, coat or shoulders. A short passage can still be useful even if most fields remain blank.",
  },
  {
    question: "下载的角色设定表是什么格式，能给团队用吗？",
    answer:
      "可以下载 Markdown 或 JSON。两种格式都包含输入段落、编辑后的档案、逐条原文引用、推断标记和四段肖像提示词。Markdown 方便与编辑或插画师一起阅读，JSON 适合导入支持该格式的工作流程。 Choose Markdown for a readable reference or JSON for structured data. Both capture your current edits, source passage, extracted quotes and four portrait prompts at the time you download.",
  },
];

export const closingCta: Section = {
  id: "cta",
  heading: "把你的段落交给工具",
  paragraphs: [
    "选一段最能让读者看见这个人物的文字，直接粘贴到首屏。核对出处、精简档案、比较四段肖像提示词，再下载 Markdown 或 JSON 设定表。",
    "Bring one passage from your draft to this book character creator. Check the quoted lines before you edit the profile, then save a character sheet alongside your manuscript. Download it before leaving the page, because the working profile only lives in this browser tab.",
  ],
};

export const sections: Section[] = [
  {
    id: "tool",
    heading: toolCopy.heading,
    paragraphs: [toolCopy.intro],
  },
  {
    id: "worked-example",
    heading: "从一段真实描写到角色档案的完整示例",
    paragraphs: [
      "下面用一段小说白描演示从原文到档案的完整过程。点击首屏的“填入示例原文”，就能用同一段文字操作。",
      "In this example, a woman tightens her scarf on a windy pier. Her worn cuffs and chipped lunchbox give the reader a concrete image before the narrator hints at her habits. This AI book character generator groups matching sentences by field. Load the example above and select Extract traits to see the original Chinese lines beside each match.",
      "Look closely at the scar beside her left eyebrow. Its location is useful for keeping her appearance consistent across chapters. The way it moves when she smiles is useful for a close portrait. Both details come from the same sentence, but they serve different purposes. Keep both in the face field rather than reducing the description to a generic scar.",
    ],
  },
  {
    id: "input-guidance",
    heading: "什么样的描写最容易出好结果",
    paragraphs: [
      "工具按句匹配常见外貌关键词。聚焦一个人物，写清具体部位、颜色、材质和动作，比堆叠抽象形容词更容易得到可用的档案。",
      "For an English passage, try: She wore a faded blue coat. A narrow scar crossed her left eyebrow. Her dark hair was tied in a loose bun. She walked with her shoulders tilted forward. Each sentence gives the extractor a recognizable feature, and separating the details makes the resulting fields easier to edit.",
      "A useful passage does not need to be long. Start with one person and a few visible details. If two characters share a scene, select the sentences about one of them first. This book character creator matches words in the passage rather than resolving who every pronoun refers to. Review sentences that mention another person before keeping them in the profile.",
      "For a quick revision exercise, compare ‘She looked unforgettable’ with ‘A pale scar split her left eyebrow.’ The first sentence describes a reaction. The second gives you a feature, a color and a location. If your draft contains only the first sentence, leave the face field empty until you find a more specific line. Adding an invented detail to the profile is a creative choice, not evidence from the book.",
    ],
  },
  {
    id: "evidence-vs-inference",
    heading: "证据与推断：每个特征都回指原文",
    paragraphs: [
      "提取结果逐条保留匹配的原句。出现“像是”“似乎”“也许”等推测词时，整条结果会标为推断，提醒你复核，而不是自动判定句中哪些细节属实。",
      "Treat the inference badge as a reading aid, not a verdict. In the sentence ‘Her shoulders were bent as if she carried a heavy burden’, the posture is visible but the burden may be figurative. The phrase ‘as if’ flags the whole sentence. Keep the posture in the profile and decide whether the interpretation belongs in your story notes.",
      "A direct quote means the words occur in your passage without a recognized uncertainty marker. It does not mean the narrator is reliable. For example, ‘She hid the scar with makeup’ mentions a scar but also tells you it may be invisible in this scene. Read the whole sentence before deciding what a portrait should show.",
      "Editing a field changes the relevant portrait prompts without rewriting the source quote. If you add a detail from a later chapter, remember that the original passage does not establish it. The downloaded sheet keeps the edited profile and the extracted quotations separate so that a collaborator can compare them.",
    ],
  },
  {
    id: "portrait-directions",
    heading: "四张肖像方向怎么选",
    paragraphs: [
      "同一份档案会得到四段不同侧重的肖像提示词。先确定你最想保留的细节，再对照下面的方向选择。",
      "Choose the realistic portrait when fabric, skin texture or a familiar expression matters most. Choose the concept sketch when you are still deciding on a silhouette. The scene illustration is a better starting point for a character whose posture, clothing and belongings tell the story. The emotional close-up gives more room to a small change in expression.",
      "Compare the text before copying a prompt. If a distinguishing detail disappears from one direction, check which profile field contains it. A coat belongs in clothing, while a distinctive smile belongs in facial features. The four prompts deliberately draw on different fields and do not render images on this page.",
      "Try changing the clothing field from ‘navy shirt’ to ‘faded navy shirt with frayed cuffs.’ The realistic portrait and scene illustration will pick up the new wording. The sketch and close-up will stay focused on other features. This gives you a way to check the emphasis of each prompt before sharing it with an illustrator or using it in an image tool.",
    ],
  },
  {
    id: "prompt-vs-profile",
    heading: "通用AI绘图提示词和角色档案的差别",
    paragraphs: [
      "角色档案记录人物有哪些特征、依据在哪里；绘图提示词则从中选择适合某个画面的信息。",
      "A generic image prompt might describe a woman in a blue coat under soft light. That is enough to suggest a composition, but it does not tell an illustrator whether the coat is mentioned in the manuscript or invented for the picture. A character profile keeps that distinction available through the source quotations.",
      "When using an AI novel character generator for a longer project, save the profile as a reference between chapters. You can change the framing of a portrait without changing the character. If the manuscript later introduces a new scar, update the relevant field and keep the new passage with your notes. Save a separate sheet for each stage of the story so a later change does not slip into an earlier scene.",
    ],
  },
  {
    id: "faq",
    heading: "常见问题",
    paragraphs: [
      "关于这个页面和它的工具，被问得最多的几件事：",
    ],
  },
  closingCta,
];

/** Full ordered page content in one export for the page component to render. */
export const pageContent = {
  meta: pageMeta,
  tool: toolCopy,
  example: workedExample,
  guidance: inputGuidance,
  directions: portraitDirections,
  promptContrast: promptVsProfile,
  faq,
  sections,
} as const;

export default pageContent;
