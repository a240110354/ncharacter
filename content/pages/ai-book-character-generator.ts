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
  title: "AI 小说角色生成器 · AI Book Character Generator",
  description:
    "粘贴一段人物描写，逐条提取外貌特征并回指原文，生成可编辑的角色档案，比较四张肖像方向并下载角色设定表。这个 ai book character generator 也可以当作 ai novel character generator、book character creator 或 novel character generator 使用：免费、无需注册，整份角色档案都在你的浏览器里生成。",
} as const;

export const toolCopy = {
  heading: "角色生成工具（首屏即是）",
  intro:
    "这就是页面的全部入口：把一段人物描写粘进下面的输入框，工具会逐条找出可用的外貌特征，每一条都附上原文出处；你可以在档案里直接修改任何一条，再比较四张肖像方向，最后把整份角色设定表下载下来。",
  passageLabel: "粘贴一段人物描写",
  passagePlaceholder:
    "例如：她站在码头的风里，三十岁上下，左眉有一道浅浅的旧疤，洗得发白的蓝布衫袖口磨出了毛边……",
  extractButton: "提取外貌特征",
  extractHint:
    "提取只做一件事：从你的原文里找出外貌线索。每一条下面都会显示它来自哪句话。",
  evidenceLabel: "出处",
  inferenceLabel: "推断",
  profileLabel: "角色档案（可直接编辑）",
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
  directionsLabel: "四张肖像方向",
  compareHint:
    "同一个角色档案可以往四个方向出肖像。先都看一遍，再决定哪一张最接近你脑中的那个人。",
  downloadButton: "下载角色设定表",
  emptyState:
    "还没有提取结果。粘贴一段描写后点“提取外貌特征”，这里会逐条列出特征和原文出处。",
} as const;

export const workedExample = {
  passageLabel: "示例原文",
  passage:
    "码头上风大，她把围巾又紧了紧。三十出头的年纪，眼角已经有了细纹，左眉尾一道浅浅的旧疤，笑起来的时候那道疤会跟着动。头发在脑后挽成一个松垮的髻，几缕碎发被风吹得贴在脸上。一件洗得发白的藏青布衫，袖口磨出了毛边，手里攥着一个掉漆的铁皮饭盒。她走路很快，肩膀微微前倾，像是习惯了赶路的人。",
  traits: [
    {
      trait: "年龄段：三十出头",
      quote: "三十出头的年纪，眼角已经有了细纹",
      derivation: "直接引用原文，无需推断。",
    },
    {
      trait: "左眉尾浅疤（表情时更明显）",
      quote: "左眉尾一道浅浅的旧疤，笑起来的时候那道疤会跟着动",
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
      derivation: "直接引用原文；“发白”和“毛边”共同指向长期穿着。",
    },
    {
      trait: "随身物件：掉漆的铁皮饭盒",
      quote: "手里攥着一个掉漆的铁皮饭盒",
      derivation: "直接引用原文；“攥”说明她一直握着它，不是随手拎着。",
    },
    {
      trait: "体态：走路快，肩膀微微前倾",
      quote: "她走路很快，肩膀微微前倾，像是习惯了赶路的人",
      derivation: "前半句引用原文；“习惯了赶路的人”是原文自己的比喻，档案里保留为推断并标注。",
    },
  ] as TraitEvidence[],
  steps: [
    {
      step: "1. 粘贴原文",
      detail: "把上面这段描写原样粘进输入框，不做任何改写——改写会破坏后面的出处对照。",
    },
    {
      step: "2. 逐条提取",
      detail: "工具每次只处理一条特征线索：先给出特征标签，再附上它来自原文的哪一句。",
    },
    {
      step: "3. 区分证据与推断",
      detail: "“肩膀前倾”是证据，“习惯了赶路”是推断。档案里两者都在，但推断会被明确标注，方便你回头核对。",
    },
    {
      step: "4. 编辑成档案",
      detail: "六条特征落进档案的字段里：年龄段、面部、发型、衣着、随身物件、体态。任何一条都能直接改。",
    },
    {
      step: "5. 比较四个方向",
      detail: "同一份档案在四张肖像方向里各出一张草图式的描述，挑最接近的那张。",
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
    "长度适中：一百到三百字的连续描写，通常足够提取六到十条特征。",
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
      "基于档案逐条拼提示词：年龄段与面部特征写在最前，衣着材质次之，随身物件作为手持道具，背景留给原文的场景（码头、风）。",
  },
  {
    name: "线稿 / 概念草图",
    bestFor:
      "你还在定角色，不想被某个具体长相锁死。草图方向只保留轮廓信息：发髻的位置、疤痕的走向、肩膀前倾的姿态线。",
    promptSketch:
      "只取档案中不会变的结构性特征（疤的位置、发型、体态），弱化颜色和材质词，留出后续修改空间。",
  },
  {
    name: "时代 / 场景插画",
    bestFor:
      "原文自带场景时（码头、风、饭盒），这个方向把角色放进她本来的环境里，用场景烘托身份感。",
    promptSketch:
      "档案 + 原文场景词一起进提示词：人物占画面主体，码头与风作为环境层，饭盒放在持握位置，光照随场景而不是随人脸。",
  },
  {
    name: "情绪特写",
    bestFor:
      "你想强调某个瞬间的表情动态——比如“笑起来那道疤会跟着动”。特写方向放大面部线索，其余信息退到景深之外。",
    promptSketch:
      "只保留面部字段的档案条目（眉尾疤痕、眼角细纹、碎发），加一个表情动词作为整张图的锚点。",
  },
];

export const promptVsProfile = {
  profilePoints: [
    "角色档案是给人读、也给你反复修改的：每一条都短、都可编辑、都带出处。",
    "档案能存“证据 vs 推断”的区分，提示词做不到——提示词里所有内容看起来都同等可信。",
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
    question: "这个 ai book character generator 和普通的提示词生成器有什么不同？",
    answer:
      "普通提示词生成器帮你“写一串指令”，这个 ai book character generator 帮你“建一个角色”：从你自己的描写出发，逐条提取特征并回指原文，产出一份可编辑、可下载的角色档案，提示词只是档案在某个肖像方向上的派生物。",
  },
  {
    question: "它作为 ai novel character generator，能处理中文小说里的描写吗？",
    answer:
      "能。工具是逐句对照原文工作的，中文小说里最常见的白描（衣着、疤痕、动作、随身物件）正是它提取的重点。原文是什么语言，出处就保留什么语言，不会翻译或改写你的句子。",
  },
  {
    question: "我需要会写提示词才能用这个 book character creator 吗？",
    answer:
      "不需要。这个 book character creator 的输入就是一段普通的人物描写——你平时写小说怎么描述角色，就怎么粘进来。四张肖像方向各配了一段提示词示意，照着拼就行，不用你从零学提示词写法。",
  },
  {
    question: "novel character generator 提取出来的特征我可以改吗？",
    answer:
      "全部可以改。档案的每一个字段都是可直接编辑的文本框。改完之后，四个肖像方向和下载的角色设定表都会用你改后的版本——工具尊重你的判断，不把提取结果当成定论。",
  },
  {
    question: "一段描写太短，提取不出几条特征怎么办？",
    answer:
      "六条以下也能成档案，只是肖像方向的发挥空间会小一些。此时建议回到原文补一段带具体名词的描写（见“什么样的描写最容易出好结果”），再重新提取一次；补写比让工具凭空补全可靠得多。",
  },
  {
    question: "下载的角色设定表是什么格式，能给团队用吗？",
    answer:
      "设定表是一份纯文本档案：角色字段、每条特征、以及对应的原文出处，按顺序排好。任何编辑器和写作协作工具都能直接打开，适合塞进你的作品集或发给插画师当参考。",
  },
];

export const closingCta: Section = {
  id: "cta",
  heading: "把你的段落交给工具",
  paragraphs: [
    "写到这里，页面上该说的都说完了：工具就在首屏，下面这段话只是提醒你怎么用它。回到页面顶部，把你正在写的那个人物描写粘进输入框——不用整理、不用改写成“提示词腔”，原样就好。",
    "点“提取外貌特征”，看每一条线索如何回到你的原文；改掉你不认同的那几条；在四张肖像方向里挑一张最接近的；然后把角色设定表下载下来，放进你的稿子旁边。整个过程不收费、不设门槛，工具就在这个页面上，粘进来就能用。",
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
      "下面用一个完整例子演示工具的每一步。先看原文——这是一段典型的小说白描，里面藏着至少六条可提取的外貌线索：",
    ],
  },
  {
    id: "input-guidance",
    heading: "什么样的描写最容易出好结果",
    paragraphs: [
      "工具忠实于你给的原文：原文里有具体画面的句子会变成档案，没有画面的句子它不会替你补。所以输入质量直接决定档案质量。",
    ],
  },
  {
    id: "evidence-vs-inference",
    heading: "证据与推断：每个特征都回指原文",
    paragraphs: [
      "这个页面最重要的原则：档案里的每一条特征，要么是原文的直接引用，要么在引用的基础上明确标注“这是推断”。工具不会混合两者——你随时能分辨“她说过的”和“工具猜的”。",
      "推断不是坏事。“肩膀微微前倾，像是习惯了赶路的人”里的后半句就是原文自己做的推断，它往往是最有性格的部分。关键在于标注：推断保留推断的位置，证据保留证据的位置，两者不冒充对方。",
    ],
  },
  {
    id: "portrait-directions",
    heading: "四张肖像方向怎么选",
    paragraphs: [
      "同一份角色档案不必只出一张像。四个方向各有用途，先全部看一遍再决定，比一开始就锁定一个方向更省返工。",
    ],
  },
  {
    id: "prompt-vs-profile",
    heading: "通用AI绘图提示词和角色档案的差别",
    paragraphs: [
      "很多人把“生成角色”和“写提示词”当成同一件事，它们不是。档案是长期资产，提示词是一次性消耗品：",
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
