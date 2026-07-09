const stages = [
  {
    title: "前策阶段",
    current: true,
    goal: "从运营需求转化为视觉方向提案",
    chain: "Brief 拆解 → 发散 → 灵感收集 → 方向收束 → 风格 Demo → 视觉提案",
  },
  {
    title: "DEMO 阶段",
    goal: "将选定方向转化为可验证的视觉方案",
    chain: "后续补充 Demo 打样、评审反馈、方向验证与迭代规则。",
  },
  {
    title: "落地细化阶段",
    goal: "从 Demo 方向确定最终方案，并转化为可正式交付的活动 Banner",
    chain: "Banner 底图细化 → 字体设计延展 → PS 精修输出",
  },
];

const nodes = [
  {
    id: "brief",
    index: "01",
    name: "Brief 拆解",
    time: "1–2h",
    min: 1,
    max: 2,
    role: "ai",
    tag: "AI 高度辅助",
    agentLevel: "高度可 Agent 化",
    goal: "把运营语言转化为视觉策略问题。",
    output: "Brief 拆解文档，包括活动目标、品牌调性、用户情绪、产品角色、视觉机会点、限制条件。",
    designer: ["提供活动策划、VI 手册、品牌官网、竞品官网、本次活动产品信息。", "判断 AI 拆解是否抓住重点。", "补充缺失信息。"],
    ai: ["拆解活动目标、品牌调性、用户情绪、产品角色、传播重点、视觉机会点、限制条件。"],
    visual: "Step 1 Strategy Breakdown PDF 预览",
    visualType: "pdf",
    visualFile: "assets/step-1-strategy-breakdown.pdf",
    hover: "把零散需求变成结构化策略问题，是后续发散和提案叙事的入口。",
  },
  {
    id: "diverge",
    index: "02",
    name: "发散",
    time: "1–2h",
    min: 1,
    max: 2,
    role: "ai",
    tag: "AI 高度辅助",
    agentLevel: "高度可 Agent 化",
    goal: "从一个 Brief 发散出多个创意方向。",
    output: "5–8 个创意方向，包括创意概念、场景想象、情绪关键词、视觉关键词、搜图关键词。",
    designer: ["判断哪些方向符合品牌、产品和活动目标。", "剔除空泛、不成立、不可执行的方向。"],
    ai: ["基于 Brief 输出 5–8 个创意方向。", "同步生成创意概念、场景想象、情绪关键词、视觉关键词、搜图关键词。"],
    visual: "视觉创意方向发散 PDF 预览",
    visualType: "pdf",
    visualFile: "assets/visual-creative-direction-divergence.pdf",
    hover: "AI 负责打开方向池，设计师负责筛掉不成立的方向。",
  },
  {
    id: "inspiration",
    index: "03",
    name: "灵感收集",
    time: "3–6h",
    min: 3,
    max: 6,
    role: "designer",
    tag: "设计师核心判断",
    agentLevel: "部分可 Agent 化",
    goal: "用真实视觉参考验证创意方向，并建立视觉认知基础。",
    output: "分类素材池，包括构图、色调、字体、版式、人物状态、场景氛围等维度。",
    designer: ["根据关键词在 Pinterest、Behance、广告案例库等平台搜图。", "筛选、分类、标注参考图并建立素材池。", "判断哪些参考真正符合品牌与方向。", "明确每张图参考的是构图、色调、字体、版式、人物状态还是场景氛围。"],
    ai: ["提供搜索关键词。", "辅助图片分类、风格识别、标签整理和参考用途说明。"],
    visual: "灵感收集分析截图",
    visualType: "images",
    visualImages: [
      {
        src: "assets/inspiration-pinterest-search.png",
        title: "Pinterest 灵感搜索截图",
      },
      {
        src: "assets/inspiration-material-pool.png",
        title: "素材池分类截图",
      },
    ],
    hover: "人工参与度最高的节点之一，核心在参考价值判断和视觉认知建立。",
  },
  {
    id: "converge",
    index: "04",
    name: "方向收束",
    time: "3–6h",
    min: 3,
    max: 6,
    role: "designer",
    tag: "设计师核心判断",
    agentLevel: "核心判断依赖人工",
    goal: "从发散方向中筛选出最有价值的方向，并建立完整视觉语言体系。",
    output: "3–4 个视觉方向，包括 Mood Board、字体方向、版式方向、色彩体系、视觉语言、生图策略。",
    designer: ["基于素材池进行方向筛选、合并、淘汰。", "判断品牌匹配度、概念强度、视觉差异、执行可行性和延展价值。", "整理风格方向、字体方向、版式方向、色彩体系、摄影风格和视觉语言素材。", "将收束后的设计思路和创意概念告诉 AI。"],
    ai: ["将设计师收束后的概念和素材整理成 Mood Board 和方向收束表。", "提炼 Mood 关键词、视觉语言描述、字体建议和版式建议。", "辅助整理生图提示词结构，输出可执行视觉方向及 MJ 生图提示词。"],
    visual: "方向收束 Mood Board",
    visualType: "images",
    visualImages: [
      {
        src: "assets/converge-op1-mood.png",
        title: "OP1 风格 Mood",
      },
      {
        src: "assets/converge-op2-mood.png",
        title: "OP2 风格 Mood",
      },
      {
        src: "assets/converge-op3-mood.png",
        title: "OP3 风格 Mood",
      },
      {
        src: "assets/converge-op4-mood.png",
        title: "OP4 风格 Mood",
      },
      {
        src: "assets/converge-process-preview.png",
        title: "MJ提示词生成",
      },
    ],
    hover: "前策的关键决策点，AI 可以辅助分析，但不能替代审美取舍。",
  },
  {
    id: "demo",
    index: "05",
    name: "风格 Demo",
    time: "3–6h",
    min: 3,
    max: 6,
    role: "ai",
    tag: "AI 高度辅助",
    agentLevel: "高度可 Agent 化",
    goal: "用风格 Demo 验证方向是否成立。",
    output: "每个方向 3-5 张风格 demo。",
    designer: ["将 Mood 转换为可执行画面。", "用 MJ 多轮生图。", "选择最能代表方向的 Demo。", "判断方向是否有 Campaign 记忆点。"],
    ai: ["生成 MJ 提示词。", "拆解画面主体、构图、光影、风格、比例、限制项。", "辅助记录每轮迭代问题。"],
    visual: "风格 Demo 生成过程与结果图",
    visualType: "images",
    visualImages: [
      {
        src: "assets/demo-mj-underwater-grid.png",
        title: "MJ 水下风格生成截图",
      },
      {
        src: "assets/demo-mj-beach-grid.png",
        title: "MJ 海滩群像生成截图",
      },
      {
        src: "assets/demo-op1-1.png",
        title: "OP1 Demo 01",
      },
      {
        src: "assets/demo-op1-2.png",
        title: "OP1 Demo 02",
      },
      {
        src: "assets/demo-op1-3.png",
        title: "OP1 Demo 03",
      },
      {
        src: "assets/demo-op3-1.png",
        title: "OP3 Demo 01",
      },
      {
        src: "assets/demo-op3-2.png",
        title: "OP3 Demo 02",
      },
      {
        src: "assets/demo-op3-3.png",
        title: "OP3 Demo 03",
      },
    ],
    hover: "Prompt 生成和迭代记录可以高度自动化，最终 Demo 选择仍由设计师判断。",
  },
  {
    id: "proposal",
    index: "06",
    name: "视觉提案",
    time: "2–4h",
    min: 2,
    max: 4,
    role: "ai",
    tag: "AI 高度辅助",
    agentLevel: "高度可 Agent 化",
    goal: "把前策过程整理成可沟通、可评审的方案。",
    output: "视觉方向提案，包括 Brief 拆解、创意概念、风格 Mood、风格 Demo、字体方向、版式方向、推荐路径。",
    designer: ["选择最终进入提案的方向。", "判断提案结构、叙事逻辑和推荐顺序。", "补充设计判断。"],
    ai: ["整理 Brief 拆解、创意概念、Mood 描述、Demo 说明。", "整理字体方向、版式方向、方向对比和推荐路径。"],
    visual: "视觉提案网页预览",
    visualType: "site",
    visualUrl: "https://uggd8ia7ukmv.space.minimaxi.com/#direction-01",
    hover: "把过程变成可评审叙事，AI 擅长整理，设计师负责推荐逻辑。",
  },
];

function stage2Image(sourceName, extension, title = sourceName) {
  return {
    src: `assets/stage-2/${sourceName}.${extension}`,
    title,
  };
}

function stage3Image(sourceName, extension, title = sourceName) {
  return {
    src: `assets/stage-3/${sourceName}.${extension}`,
    title,
  };
}

const demoNodes = [
  {
    id: "composition",
    index: "01",
    name: "构图重构 Demo",
    time: "2–4h",
    min: 2,
    max: 4,
    role: "ai",
    tag: "AI 高度辅助",
    emphasis: "构图与风格验证",
    agentLevel: "高度可 Agent 化，但最终构图判断依赖设计师",
    goal: "在保留一阶段确认的视觉风格前提下，根据版式参考重新构建画面构图，得到 2–3 个可继续深化的构图版本。",
    input: ["一阶段确认的视觉方向", "一阶段风格 Demo", "版式参考", "画面比例与使用场景"],
    output: ["2–3 个构图正确、风格正确的画面 Demo", "构图迭代过程记录", "可进入字体设计阶段的基础画面"],
    designer: ["选择一阶段中已确认的方向和风格 Demo", "提供版式参考", "判断 AI 的设计分析是否准确", "判断构图是否符合活动视觉目标", "筛选 2–3 个可继续深化的构图版本"],
    ai: ["分析风格 Demo 的视觉特征", "分析版式参考的构图逻辑", "在保留风格的前提下重构图片构图", "生成多轮构图 Demo", "辅助总结每轮问题和优化方向"],
    microFlow: ["设计分析", "生图迭代", "结果筛选"],
    visual: "构图重构 Demo 过程与结果图",
    visualType: "images",
    visualImages: [
      stage2Image("过程图1-1", "png"),
      stage2Image("过程图1-2", "png"),
      stage2Image("过程图1-3", "png"),
      stage2Image("结果图1-1", "png.jpg"),
      stage2Image("结果图1-2", "png"),
      stage2Image("结果图1-3", "png"),
      stage2Image("结果图1-4", "png"),
      stage2Image("结果图1-5", "png"),
      stage2Image("结果图1-6", "png"),
    ],
    hover: "先验证构图和风格是否成立，再进入字体与排版测试。",
  },
  {
    id: "typography",
    index: "02",
    name: "字体设计与排版 Demo",
    time: "3–6h",
    min: 3,
    max: 6,
    role: "ai",
    tag: "AI 高度辅助",
    emphasis: "字体与排版验证",
    agentLevel: "高度可 Agent 化，但字体审美和最终选择依赖设计师",
    goal: "在构图和风格已经成立的图片基础上，根据一阶段确认的字体设计方向，生成多版字体设计和排版 Demo。",
    input: ["节点 1 得到的构图 Demo", "一阶段确认的字体设计方向", "字体设计参考", "文案内容", "信息层级要求"],
    output: ["5–10 张字体设计与排版 Demo", "字体风格测试结果", "可进入落地细化阶段的视觉 Demo 方向"],
    designer: ["选择构图正确、风格正确的基础画面", "提供字体设计方向参考", "判断 AI 的字体设计分析是否准确", "判断字体是否符合品牌气质和活动情绪", "判断排版是否清晰、有层级、可读", "筛选 5–10 张可进入下一阶段的 Demo"],
    ai: ["分析字体参考的风格特征", "分析画面构图中的排版空间", "结合文案生成字体设计与排版方案", "在基础画面上进行多轮字体设计和排版生成", "辅助记录每轮字体和排版问题"],
    microFlow: ["设计分析", "生图迭代", "结果筛选"],
    visual: "字体设计与排版 Demo 过程与结果图",
    visualType: "images",
    visualImages: [
      stage2Image("过程图2-1", "png"),
      stage2Image("过程图2-2", "png"),
      stage2Image("过程图2-3", "png"),
      stage2Image("结果图2-1", "jpg"),
      stage2Image("结果图2-2", "jpg"),
      stage2Image("结果图2-3", "jpg"),
      stage2Image("结果图2-4", "jpg"),
      stage2Image("结果图2-5", "jpg"),
      stage2Image("结果图2-6", "jpg"),
      stage2Image("结果图2-7", "jpg"),
      stage2Image("结果图2-8", "jpg"),
      stage2Image("结果图2-9", "jpg"),
      stage2Image("结果图2-10", "jpg"),
      stage2Image("结果图2-11", "jpg"),
      stage2Image("结果图2-12", "jpg"),
      stage2Image("结果图2-13", "jpg"),
      stage2Image("结果图2-14", "jpg"),
      stage2Image("结果图2-15", "jpg"),
      stage2Image("结果图2-16", "jpg"),
      stage2Image("结果图2-17", "jpg"),
      stage2Image("结果图2-18", "jpg"),
      stage2Image("结果图2-19", "jpg"),
      stage2Image("结果图2-20", "jpg"),
    ],
    hover: "在已成立的画面上测试字体风格、层级和可读性。",
  },
];

const refinementNodes = [
  {
    id: "background",
    index: "01",
    name: "Banner 底图细化与高清化",
    time: "2–4h",
    min: 2,
    max: 4,
    role: "ai",
    tag: "AI 高度辅助 / 设计师质量判断",
    emphasis: "底图优化与产品替换",
    agentLevel: "高度可 Agent 化；最终画面质量判断依赖设计师。",
    goal: "从 DEMO 阶段筛选出的方向中确定一个方案，用 nanobanana pro 进行细节优化和产品替换，再进入超分工作流进行高清放大，得到可进入 PS 调整的 Banner 底图。",
    input: ["DEMO 阶段筛选出的最终方向", "构图和风格已确认的设计 Demo", "产品实物图或产品参考", "品牌视觉要求", "Banner 尺寸和使用场景"],
    output: ["优化后的 Banner 底图", "产品替换后的画面版本", "高清放大后的 PS 可用底图"],
    designer: ["从上一阶段 Demo 中选择最终落地方向", "判断产品替换是否准确", "判断风格是否延续 Demo 方向", "判断画面细节是否适合进入 PS", "确认高清放大后的底图质量"],
    ai: ["使用 nanobanana pro 做细节优化", "完成产品替换和画面融合", "保持原有构图与视觉风格", "通过超分工作流提升底图清晰度", "输出可进入 PS 的底图版本"],
    microFlow: ["底图细化", "产品替换", "高清放大"],
    visual: "Banner 底图细化过程图",
    visualType: "images",
    visualImages: [
      stage3Image("过程图1-1", "png"),
      stage3Image("过程图1-2", "png"),
      stage3Image("过程图1-3", "png"),
    ],
    hover: "从已验证 Demo 进入可交付底图，重点是底图质量、产品准确性和清晰度。",
  },
  {
    id: "typography-extension",
    index: "02",
    name: "字体设计延展与排版测试",
    time: "3–5h",
    min: 3,
    max: 5,
    role: "ai",
    tag: "AI 高度辅助 / 设计师审美判断",
    emphasis: "字体变体与排版测试",
    agentLevel: "高度可 Agent 化；字体审美和最终选择依赖设计师。",
    goal: "基于已确认的字体设计方向，用 image2 延展出多个相似度接近但细节不同的字体设计版本，并测试不同排版细节。",
    input: ["上一步优化后的 Banner 底图", "DEMO 阶段确认的字体设计方向", "字体设计参考", "活动主标题和辅助文案", "信息层级要求"],
    output: ["多个字体设计变体", "多个字体排版测试版本", "可导入 PS 修复调整的高完成度字体方案"],
    designer: ["判断字体方向是否延续上一阶段", "筛选相似度接近但细节不同的字体版本", "判断字体是否可读、是否有品牌气质", "判断排版层级是否清晰", "选择完成度高的版本导入 PS"],
    ai: ["用 image2 延展字体设计版本", "保持字体方向一致，同时生成细节差异", "测试不同文字排版方式", "输出多版字体设计和排版 Demo"],
    microFlow: ["字体延展", "排版测试", "版本筛选"],
    visual: "字体设计延展过程图",
    visualType: "images",
    visualImages: [
      stage3Image("过程图2-1", "png"),
      stage3Image("过程图2-2", "png"),
      stage3Image("过程图2-3", "png"),
    ],
    hover: "在既定方向里做相似变体和排版测试，重点是可读性、品牌气质和细节差异。",
  },
  {
    id: "final-polish",
    index: "03",
    name: "PS 精修与最终输出",
    time: "4–8h",
    min: 4,
    max: 8,
    role: "designer",
    tag: "设计师核心执行 / AI 辅助检查",
    emphasis: "最终精修与交付质量",
    agentLevel: "部分可 Agent 化；核心精修和最终交付强依赖设计师。",
    goal: "在 PS 中完成最终设计精修，包括产品实物校色、底图细节调整、字体设计修复、点缀元素添加和最终 Banner 输出。",
    input: ["高清 Banner 底图", "筛选后的字体设计版本", "产品实物参考", "品牌视觉规范", "最终交付尺寸"],
    output: ["最终 Banner 设计稿", "可交付导出图", "可复盘的最终版本结果图"],
    designer: ["对产品进行实物校色", "微调画面细节", "修复字体设计问题", "调整文字排版和层级", "增加点缀元素提升 Banner 完成度", "输出最终结果"],
    ai: ["辅助检查画面问题", "辅助生成局部点缀元素参考", "辅助整理最终输出检查清单", "辅助记录修改前后差异"],
    microFlow: ["PS 精修", "质量检查", "最终输出"],
    visual: "最终输出结果图",
    visualType: "images",
    visualImages: [
      stage3Image("结果图1", "jpg", "结果图3-1"),
      stage3Image("结果图2", "jpg", "结果图3-2"),
      stage3Image("结果图3", "jpg", "结果图3-3"),
    ],
    hover: "最终质量在这里收口，AI 辅助检查，设计师完成校色、修复、精修和交付判断。",
  },
];

const refinementSummaryCards = [
  "落地细化阶段的核心是收敛执行，把已验证的 Demo 转化为可正式交付的 Banner。",
  "AI 适合承担底图优化、产品替换、高清放大、字体变体和排版测试，提高细节执行效率。",
  "最终质量仍依赖设计师完成产品校色、字体修复、PS 精修、点缀元素控制和交付判断。",
];

const capabilitySkills = [
  {
    id: "brief-skill",
    index: "01",
    name: "Brief 拆解 Skill",
    ability: "结构化拆解",
    node: "Brief 拆解",
    work: "将 Brief、品牌资料、产品信息整理成视觉策略问题",
    judgment: "确认是否抓住活动重点",
    x: 50,
    y: 18,
  },
  {
    id: "diverge-skill",
    index: "02",
    name: "创意发散 Skill",
    ability: "方向生成",
    node: "发散",
    work: "生成多个创意方向、视觉关键词和搜图关键词",
    judgment: "筛选符合品牌和活动目标的方向",
    x: 77,
    y: 34,
  },
  {
    id: "search-skill",
    index: "03",
    name: "搜索转译 Skill",
    ability: "关键词转译 / 素材标签",
    node: "灵感收集",
    work: "生成搜图关键词、辅助参考图标签分类",
    judgment: "筛选真正符合品牌气质的素材",
    key: true,
    x: 77,
    y: 66,
  },
  {
    id: "language-skill",
    index: "04",
    name: "视觉语言整理 Skill",
    ability: "Mood / 视觉语言整理",
    node: "方向收束",
    work: "辅助提炼 Mood、视觉语言和方向评估",
    judgment: "完成方向取舍与审美判断",
    key: true,
    x: 50,
    y: 82,
  },
  {
    id: "prompt-skill",
    index: "05",
    name: "Prompt 转译 Skill",
    ability: "生图 Prompt / 迭代记录",
    node: "风格 Demo",
    work: "生成多模型 Prompt 并记录迭代过程",
    judgment: "筛选最具 Campaign 记忆点的 Demo",
    x: 23,
    y: 66,
  },
  {
    id: "proposal-skill",
    index: "06",
    name: "提案整理 Skill",
    ability: "提案结构化",
    node: "视觉提案",
    work: "整理提案结构、方向说明和推荐路径",
    judgment: "决定提案表达方式和推荐顺序",
    x: 23,
    y: 34,
  },
];

const guardrailKeywords = ["灵感筛选", "品牌判断", "方向取舍", "Mood 构建", "审美决策", "最终判断"];

const capabilityGrowthPath = [
  "前策 SOP 拆解",
  "暴露 Skill 需求",
  "沉淀能力模块",
  "形成前策阶段 Agent 能力拼图",
  "后续继续补充 DEMO / 落地细化拼图",
  "最终形成完整 Agent 能力地图",
];

const demoCapabilityIntro = {
  lead: "相比前策阶段，DEMO 阶段更依赖设计师对画面质量的判断，因此 AI 在这一阶段不仅承担设计分析和流程辅助能力，同时具备核心的生图能力，帮助设计师快速完成构图验证、风格验证、字体设计测试和排版测试，大幅提升迭代效率。",
  aiAssist: ["设计分析", "Prompt 转译", "构图测试", "字体与排版测试", "生图生成", "多轮迭代优化", "迭代记录"],
  designer: "设计师则负责最终判断构图是否成立、风格是否准确、字体是否符合品牌气质，以及哪些 Demo 值得进入下一阶段。",
};

const demoCapabilitySkills = [
  {
    id: "demo-analysis",
    index: "01",
    name: "设计分析 Skill",
    ability: "设计分析",
    node: "构图重构 Demo / 字体设计与排版 Demo",
    work: ["分析风格 Demo 的视觉特征", "分析版式参考中的构图逻辑", "分析字体参考中的设计特征", "整理参考素材并输出设计分析结论", "提炼后续生图所需的关键视觉要素"],
    judgment: ["判断分析是否准确", "补充品牌和活动目标相关判断", "确认后续生成方向"],
    x: 50,
    y: 15,
  },
  {
    id: "demo-composition",
    index: "02",
    name: "构图测试 Skill",
    ability: "构图测试",
    node: "构图重构 Demo",
    work: ["根据风格 Demo 和版式参考生成构图方案", "输出构图测试 Prompt", "辅助生成多个构图版本", "保持风格一致性的前提下重构画面布局", "快速测试不同构图方向"],
    judgment: ["判断构图是否符合活动目标", "判断画面是否具备落地空间", "筛选可继续深化的构图版本"],
    x: 85,
    y: 37,
  },
  {
    id: "demo-generation",
    index: "03",
    name: "生图生成 Skill",
    ability: "视觉 Demo 生成与迭代",
    node: "构图重构 Demo / 字体设计与排版 Demo",
    work: ["基于设计分析结果生成视觉 Demo", "根据参考图保持风格一致性", "快速生成多轮测试版本", "输出不同构图、不同视觉重心的方案", "支持字体设计与排版阶段的画面生成", "根据反馈持续优化生成结果"],
    judgment: ["判断生成结果是否符合视觉方向", "判断风格是否准确传达品牌气质", "判断画面质量是否达到提案标准", "决定保留和淘汰哪些版本"],
    key: true,
    x: 85,
    y: 72,
  },
  {
    id: "demo-typography",
    index: "04",
    name: "字体与排版 Skill",
    ability: "字体与排版测试",
    node: "字体设计与排版 Demo",
    work: ["分析字体方向参考", "生成字体设计与排版 Prompt", "测试不同字体和排版组合", "在已有构图基础上生成字体设计方案", "快速验证不同信息层级和版式结构"],
    judgment: ["判断字体是否符合品牌气质", "判断字体是否符合活动情绪", "判断排版是否清晰、有层级、可读", "判断字体是否具备视觉记忆点"],
    x: 15,
    y: 37,
  },
  {
    id: "demo-iteration",
    index: "05",
    name: "迭代记录 Skill",
    ability: "过程记录与整理",
    node: "构图重构 Demo / 字体设计与排版 Demo",
    work: ["记录每轮生成结果", "整理过程图与结果图", "总结每轮调整方向", "记录 Prompt 变化与优化策略", "建立可复盘的迭代记录"],
    judgment: ["判断是否继续迭代", "判断哪些结果值得保留", "判断哪些结果进入下一阶段"],
    x: 15,
    y: 72,
  },
];

const demoCapabilitySummary = [
  {
    name: "设计分析 Skill",
    text: "负责设计分析",
  },
  {
    name: "构图测试 Skill",
    text: "负责构图测试",
  },
  {
    name: "生图生成 Skill",
    text: "负责视觉 Demo 生成与迭代",
  },
  {
    name: "字体与排版 Skill",
    text: "负责字体与排版测试",
  },
  {
    name: "迭代记录 Skill",
    text: "负责过程记录与整理",
  },
];

const refinementCapabilityGroups = [
  {
    group: "底图优化能力",
    summary: "辅助完成 Banner 底图细化、产品替换和高清化。",
    skills: [
      {
        name: "图片优化 Skill",
        flow: "Banner 底图细化与高清化",
        ai: ["使用编辑模型优化画面细节", "根据参考图完成产品替换", "保持原有构图和风格方向", "调用超分工作流提升清晰度"],
        designer: ["判断优化效果是否合理", "判断产品替换是否准确", "判断画面是否符合最终方向"],
        limit: ["风格一致性判断", "画面完成度判断"],
      },
    ],
  },
  {
    group: "字体与排版能力",
    summary: "辅助生成字体候选和排版尝试，帮助设计师快速筛选可进入 PS 的方向。",
    skills: [
      {
        name: "字体延展 Skill",
        flow: "字体设计延展与排版测试",
        ai: ["基于已确认字体方向生成多个相似版本", "测试不同字体细节变化", "输出多个字体设计候选方案"],
        designer: ["判断字体气质是否正确", "判断字体是否符合品牌调性", "选择进入 PS 的字体版本"],
        limit: ["字体审美判断", "品牌气质判断"],
      },
      {
        name: "排版探索 Skill",
        flow: "字体设计延展与排版测试",
        ai: ["测试不同文字排版方式", "辅助调整信息层级", "输出多个排版尝试版本"],
        designer: ["判断排版节奏", "判断信息层级是否合理", "决定最终版式方案"],
        limit: ["版式设计判断", "视觉平衡判断"],
      },
    ],
  },
  {
    group: "交付检查能力",
    summary: "辅助整理输出和检查清单，但最终交付责任仍由设计师承担。",
    skills: [
      {
        name: "交付检查 Skill",
        flow: "PS 精修与最终输出",
        ai: ["检查尺寸和清晰度", "检查文字错误", "辅助整理输出版本", "生成交付检查清单"],
        designer: ["完成最终精修", "确认最终交付版本", "对设计质量负责"],
        limit: ["最终交付判断", "最终设计责任"],
      },
    ],
  },
];

const refinementCapabilityConclusion = "落地细化阶段中，AI 更适合作为设计执行辅助工具，承担优化、延展和检查工作；设计师则负责产品真实性、字体审美、画面完成度和最终交付质量的判断。";

function StageOverview() {
  const target = document.querySelector("#stage-cards");
  target.innerHTML = stages
    .map((stage) => `
      <article class="card ${stage.current ? "is-current" : ""}">
        <h3>${stage.title}</h3>
        <p>${stage.goal}</p>
        <small>${stage.chain}</small>
      </article>
    `)
    .join("");
}

function getAgentTagClass(level) {
  if (level.includes("高度")) return "agent";
  if (level.includes("人工")) return "human";
  return "designer";
}

function ProcessTimeline({ targetSelector = "#timeline", nodeList = nodes, detailPrefix = "detail" } = {}) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  target.innerHTML = nodeList
    .map((node, index) => `
      <button class="node-card ${node.role}" type="button" data-node-target="${detailPrefix}-${node.id}" aria-label="查看${node.name}节点详情">
        <span class="route-pin" aria-hidden="true">${node.index}</span>
        <span class="index">节点 ${node.index}</span>
        <h3>${node.name}</h3>
        <div class="meta-line">
          <span class="tag ${node.role === "designer" ? "designer" : "ai"}">${node.tag}</span>
          <span class="tag agent">${node.time}</span>
        </div>
        <p>${node.emphasis || node.agentLevel}</p>
        ${index < nodeList.length - 1 ? '<span class="flow-connector" aria-hidden="true"></span>' : ""}
        <span class="node-tooltip">${node.hover}</span>
      </button>
    `)
    .join("");
}

function NodeDetailCard({ targetSelector = "#detail-grid", nodeList = nodes, detailPrefix = "detail", goalLabel = "目的", showExecutionFields = false } = {}) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  target.innerHTML = nodeList
    .map((node, index) => `
      <article class="detail-card ${node.role} ${index < nodeList.length - 1 ? "has-next" : ""}" id="${detailPrefix}-${node.id}" data-node-detail="${detailPrefix}-${node.id}">
        <div class="detail-route" aria-hidden="true">
          <span>STEP</span>
          <strong>${node.index}</strong>
          <em>${node.name}</em>
        </div>
        <div class="detail-main">
          <div class="meta-line">
            <span class="tag ${node.role === "designer" ? "designer" : "ai"}">节点 ${node.index}</span>
            <span class="tag ${getAgentTagClass(node.agentLevel)}">${node.agentLevel}</span>
            <span class="tag agent">${node.time}</span>
          </div>
          <h3>${node.name}</h3>
          ${node.microFlow ? renderMicroFlow(node.microFlow) : ""}
          <div class="detail-body">
            <div class="detail-block">
              <strong>${goalLabel}</strong>
              <p>${node.goal}</p>
            </div>
            ${node.input ? `
              <div class="detail-block">
                <strong>关键输入</strong>
                <ul>${node.input.map((item) => `<li>${item}</li>`).join("")}</ul>
              </div>
            ` : ""}
            <div class="detail-block">
              <strong>设计师做的事</strong>
              <ul>${node.designer.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
            <div class="detail-block">
              <strong>AI 做的事</strong>
              <ul>${node.ai.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
            <div class="detail-block">
              <strong>关键输出</strong>
              ${Array.isArray(node.output) ? `<ul>${node.output.map((item) => `<li>${item}</li>`).join("")}</ul>` : `<p>${node.output}</p>`}
            </div>
            ${showExecutionFields ? `
              <div class="detail-block">
                <strong>时间预估</strong>
                <p>${node.time}</p>
              </div>
              <div class="detail-block">
                <strong>是否可 Agent 化</strong>
                <p>${node.agentLevel}</p>
              </div>
            ` : ""}
          </div>
        </div>
        ${renderVisualPreview(node)}
        ${index < nodeList.length - 1 ? '<span class="detail-step-arrow" aria-hidden="true"></span>' : ""}
      </article>
    `)
    .join("");
}

function renderMicroFlow(flow) {
  return `
    <div class="micro-flow" aria-label="节点小链路">
      ${flow.map((step) => `<span>${step}</span>`).join("")}
    </div>
  `;
}

function renderVisualPreview(node) {
  if (node.visualType === "pdf") {
    return `
      <button class="pdf-preview" type="button" data-pdf-preview data-pdf-url="${node.visualFile}" aria-label="打开 ${node.visual}">
        <iframe src="${node.visualFile}#page=1&view=FitH" title="${node.visual}" aria-hidden="true"></iframe>
        <span class="pdf-preview__hitbox" aria-hidden="true"></span>
        <span class="pdf-preview__label">
          <small>PDF 预览 · 点击跳转</small>
          <strong>${node.visual}</strong>
        </span>
      </button>
    `;
  }

  if (node.visualType === "images") {
    const galleryCount = node.visualImages.length;

    return `
      <div class="image-gallery image-gallery--count-${galleryCount}" aria-label="${node.visual}">
        ${node.visualImages
          .map((image, index) => `
            <button class="image-gallery__item" type="button" data-image-preview data-image-src="${image.src}" data-image-title="${image.title}" aria-label="放大预览 ${image.title}">
              <img src="${image.src}" alt="${image.title}" loading="lazy" />
              <span>${index + 1 < 10 ? `0${index + 1}` : index + 1} · ${image.title}</span>
            </button>
          `)
          .join("")}
      </div>
    `;
  }

  if (node.visualType === "placeholders") {
    const galleryCount = node.visualPlaceholders.length;

    return `
      <div class="image-gallery image-gallery--placeholder image-gallery--count-${galleryCount}" aria-label="${node.visual}">
        ${node.visualPlaceholders
          .map((item, index) => `
            <div class="image-gallery__item image-gallery__item--placeholder" role="img" aria-label="${item}">
              <div class="image-gallery__placeholder">
                <small>${index + 1 < 10 ? `0${index + 1}` : index + 1}</small>
                <strong>${item}</strong>
              </div>
            </div>
          `)
          .join("")}
      </div>
    `;
  }

  if (node.visualType === "site") {
    return `
      <a class="site-preview" href="${node.visualUrl}" aria-label="打开 ${node.visual}">
        <iframe src="${node.visualUrl}" title="${node.visual}" aria-hidden="true"></iframe>
        <span class="site-preview__hitbox" aria-hidden="true"></span>
        <span class="site-preview__label">
          <small>网页预览 · 点击跳转</small>
          <strong>${node.visual}</strong>
        </span>
      </a>
    `;
  }

  return `<div class="placeholder" role="img" aria-label="${node.visual}">${node.visual}</div>`;
}

function RefinementSummary() {
  const target = document.querySelector("#refinement-summary");
  if (!target) return;

  target.innerHTML = refinementSummaryCards
    .map((summary, index) => `
      <article class="summary-card">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <p>${summary}</p>
      </article>
    `)
    .join("");
}

function AgentCapabilityPuzzle() {
  const target = document.querySelector("#capability-puzzle");
  const initialSkill = capabilitySkills[0];

  target.innerHTML = `
    <div class="capability-shell">
      <div class="puzzle-map" aria-label="一个前策 Agent 与 6 个 Skill 组成的能力拼图">
        <div class="guardrail-orbit" aria-hidden="true">
          <div class="guardrail-heading">
            <span>Designer Judgment Guardrail</span>
            <strong>设计师判断护栏</strong>
          </div>
          ${guardrailKeywords
            .map((keyword, index) => `<span class="guardrail-chip guardrail-chip-${index + 1}">${keyword}</span>`)
            .join("")}
        </div>
        <div class="agent-core" aria-label="前策阶段 Agent 能力拼图中心">
          <span>前策阶段</span>
          <strong>Agent 能力拼图</strong>
          <p>通过拆解前策流程，识别出该业务中的 6 类可复用 Skill 能力模块。</p>
        </div>
        ${capabilitySkills
          .map((skill, index) => `
            <button class="skill-piece ${skill.key ? "is-judgment" : ""} ${index === 0 ? "is-active" : ""}" type="button" data-skill="${skill.id}" style="--x: ${skill.x}%; --y: ${skill.y}%;" aria-label="查看 ${skill.name}">
              <span>Skill ${skill.index}</span>
              <strong>${skill.name}</strong>
              <small>核心能力：${skill.ability}</small>
              <em>对应节点：${skill.node}</em>
              ${skill.key ? "<b>设计师核心判断</b>" : ""}
            </button>
          `)
          .join("")}
      </div>
      <aside class="skill-detail" id="skill-detail-panel" aria-live="polite">
        ${renderSkillDetail(initialSkill)}
      </aside>
    </div>
    <div class="guardrail-note">
      <strong>Skill 提供能力支持。</strong>
      <span>设计师负责最终判断与决策。</span>
    </div>
    <div class="capability-growth" aria-label="拼图成长逻辑">
      ${capabilityGrowthPath
        .map((step, index) => `
          <div class="growth-step">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <strong>${step}</strong>
          </div>
        `)
        .join("")}
    </div>
  `;
}

function renderSkillDetail(skill) {
  return `
    <p class="eyebrow">Skill Detail</p>
    <h3>${skill.name}</h3>
    <dl>
      <div>
        <dt>对应节点</dt>
        <dd>${skill.node}</dd>
      </div>
      <div>
        <dt>可承担的工作</dt>
        <dd>${skill.work}</dd>
      </div>
      <div class="judgment-row">
        <dt>设计师保留判断</dt>
        <dd>${skill.judgment}</dd>
      </div>
    </dl>
  `;
}

function DemoCapabilityPuzzle() {
  const target = document.querySelector("#demo-capability-puzzle");
  const initialSkill = demoCapabilitySkills[0];
  if (!target) return;

  target.innerHTML = `
    <div class="demo-capability-intro">
      <p>${demoCapabilityIntro.lead}</p>
      <div class="demo-capability-assist" aria-label="AI 主要辅助">
        <strong>AI 主要辅助</strong>
        <div>
          ${demoCapabilityIntro.aiAssist.map((item) => `<span>${item}</span>`).join("")}
        </div>
      </div>
      <div class="demo-designer-note">
        <strong>设计师保留判断</strong>
        <p>${demoCapabilityIntro.designer}</p>
      </div>
    </div>
    <div class="capability-shell demo-capability-shell">
      <div class="puzzle-map demo-puzzle-map" aria-label="DEMO 阶段 5 个 Skill 组成的能力拼图">
        <div class="agent-core demo-agent-core" aria-label="DEMO 阶段能力拼图中心">
          <span>DEMO 阶段</span>
          <strong>能力拼图</strong>
          <p>AI 负责分析、生成、测试与记录，设计师负责判断、筛选与最终视觉决策。</p>
        </div>
        ${demoCapabilitySkills
          .map((skill, index) => `
            <button class="skill-piece demo-skill-piece ${skill.key ? "is-judgment" : ""} ${index === 0 ? "is-active" : ""}" type="button" data-demo-skill="${skill.id}" style="--x: ${skill.x}%; --y: ${skill.y}%;" aria-label="查看 ${skill.name}">
              <span>Skill ${skill.index}</span>
              <strong>${skill.name}</strong>
              <small>核心能力：${skill.ability}</small>
              <em>对应节点：${skill.node}</em>
              ${skill.key ? "<b>核心生图能力</b>" : ""}
            </button>
          `)
          .join("")}
      </div>
      <aside class="skill-detail demo-skill-detail" id="demo-skill-detail-panel" aria-live="polite">
        ${renderDemoSkillDetail(initialSkill)}
      </aside>
    </div>
    <div class="demo-capability-summary">
      <div class="demo-summary-grid" aria-label="二阶段能力拼图总结">
        ${demoCapabilitySummary
          .map((item) => `
            <article class="demo-summary-card">
              <strong>${item.name}</strong>
              <span>${item.text}</span>
            </article>
          `)
          .join("")}
      </div>
      <div class="demo-summary-conclusion">
        <p>相比前策阶段，二阶段最大的特点是 AI 已经直接参与视觉产出过程。</p>
        <p>AI 不仅负责分析和辅助，还承担了大量生图工作，包括构图验证、风格验证、字体设计测试和排版测试，通过快速生成大量视觉方案帮助设计师缩短试错周期。</p>
        <p>设计师则持续掌握核心决策权，负责构图判断、风格判断、字体判断、审美判断以及最终 Demo 的选择。</p>
        <strong>AI 负责分析、生成、测试与记录，设计师负责判断、筛选与最终视觉决策。</strong>
      </div>
    </div>
  `;
}

function RefinementCapabilityMap() {
  const target = document.querySelector("#refinement-capability-map");
  if (!target) return;

  target.innerHTML = `
    <div class="refinement-skill-map">
      ${refinementCapabilityGroups
        .map((group, groupIndex) => `
          <section class="refinement-skill-group refinement-skill-group-${groupIndex + 1}" aria-label="${group.group}">
            <div class="refinement-skill-group__heading">
              <span>${String(groupIndex + 1).padStart(2, "0")}</span>
              <div>
                <h3>${group.group}</h3>
                <p>${group.summary}</p>
              </div>
            </div>
            <div class="refinement-skill-grid refinement-skill-grid--count-${group.skills.length}">
              ${group.skills.map((skill) => renderRefinementSkillCard(skill)).join("")}
            </div>
          </section>
        `)
        .join("")}
    </div>
    <div class="refinement-capability-conclusion">
      <strong>阶段协同结论</strong>
      <p>${refinementCapabilityConclusion}</p>
    </div>
  `;
}

function renderRefinementSkillCard(skill) {
  return `
    <article class="refinement-skill-card">
      <div class="refinement-skill-card__header">
        <span>Reusable Agent Skill</span>
        <h3>${skill.name}</h3>
        <p>对应流程：${skill.flow}</p>
      </div>
      ${renderRefinementSkillBlock("AI 可执行", "ai", skill.ai)}
      ${renderRefinementSkillBlock("设计师判断", "designer", skill.designer)}
      ${renderRefinementSkillBlock("不可替代", "limit", skill.limit)}
    </article>
  `;
}

function renderRefinementSkillBlock(title, type, items) {
  return `
    <div class="refinement-skill-block refinement-skill-block--${type}">
      <strong>${title}</strong>
      <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
  `;
}

function renderDemoSkillDetail(skill) {
  return `
    <p class="eyebrow">Skill Detail</p>
    <h3>${skill.name}</h3>
    <dl>
      <div>
        <dt>对应流程节点</dt>
        <dd>${skill.node}</dd>
      </div>
      <div>
        <dt>可承担的工作</dt>
        <dd><ul>${skill.work.map((item) => `<li>${item}</li>`).join("")}</ul></dd>
      </div>
      <div class="judgment-row">
        <dt>设计师保留判断</dt>
        <dd><ul>${skill.judgment.map((item) => `<li>${item}</li>`).join("")}</ul></dd>
      </div>
    </dl>
  `;
}

function bindCapabilityPuzzle() {
  const buttons = document.querySelectorAll("[data-skill]");
  const panel = document.querySelector("#skill-detail-panel");

  function activateSkill(id) {
    const skill = capabilitySkills.find((item) => item.id === id);
    if (!skill || !panel) return;

    buttons.forEach((button) => button.classList.toggle("is-active", button.dataset.skill === id));
    panel.innerHTML = renderSkillDetail(skill);
  }

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => activateSkill(button.dataset.skill));
    button.addEventListener("focus", () => activateSkill(button.dataset.skill));
    button.addEventListener("click", () => activateSkill(button.dataset.skill));
  });
}

function bindDemoCapabilityPuzzle() {
  const buttons = document.querySelectorAll("[data-demo-skill]");
  const panel = document.querySelector("#demo-skill-detail-panel");

  function activateSkill(id) {
    const skill = demoCapabilitySkills.find((item) => item.id === id);
    if (!skill || !panel) return;

    buttons.forEach((button) => button.classList.toggle("is-active", button.dataset.demoSkill === id));
    panel.innerHTML = renderDemoSkillDetail(skill);
  }

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => activateSkill(button.dataset.demoSkill));
    button.addEventListener("focus", () => activateSkill(button.dataset.demoSkill));
    button.addEventListener("click", () => activateSkill(button.dataset.demoSkill));
  });
}

function bindTimeline({ timelineSelector = "#timeline", detailSelector = "#detail-grid" } = {}) {
  const timeline = document.querySelector(timelineSelector);
  const detailContainer = document.querySelector(detailSelector);
  if (!timeline || !detailContainer) return;

  const buttons = timeline.querySelectorAll("[data-node-target]");
  const detailCards = detailContainer.querySelectorAll("[data-node-detail]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.nodeTarget;
      const targetCard = document.querySelector(`#${targetId}`);
      buttons.forEach((item) => item.classList.toggle("active", item.dataset.nodeTarget === targetId));
      detailCards.forEach((card) => card.classList.toggle("highlight", card.dataset.nodeDetail === targetId));
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
}

function bindPdfPreviewLinks() {
  document.querySelectorAll("[data-pdf-preview]").forEach((preview) => {
    preview.addEventListener("click", (event) => {
      event.preventDefault();
      window.location.assign(preview.dataset.pdfUrl);
    });
  });
}

function bindImagePreview() {
  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.innerHTML = `
    <button class="image-lightbox__close" type="button" aria-label="关闭预览">×</button>
    <figure>
      <img alt="" />
      <figcaption></figcaption>
    </figure>
  `;
  document.body.appendChild(lightbox);

  const image = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const close = lightbox.querySelector(".image-lightbox__close");

  function closeLightbox() {
    lightbox.setAttribute("aria-hidden", "true");
    image.removeAttribute("src");
    image.alt = "";
    caption.textContent = "";
    document.body.classList.remove("is-lightbox-open");
  }

  document.querySelectorAll("[data-image-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      image.src = button.dataset.imageSrc;
      image.alt = button.dataset.imageTitle;
      caption.textContent = button.dataset.imageTitle;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-lightbox-open");
      close.focus();
    });
  });

  close.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.getAttribute("aria-hidden") === "false") {
      closeLightbox();
    }
  });
}

StageOverview();
ProcessTimeline();
NodeDetailCard();
ProcessTimeline({ targetSelector: "#demo-timeline", nodeList: demoNodes, detailPrefix: "demo-detail" });
NodeDetailCard({ targetSelector: "#demo-detail-grid", nodeList: demoNodes, detailPrefix: "demo-detail" });
ProcessTimeline({ targetSelector: "#refinement-timeline", nodeList: refinementNodes, detailPrefix: "refinement-detail" });
NodeDetailCard({ targetSelector: "#refinement-detail-grid", nodeList: refinementNodes, detailPrefix: "refinement-detail", goalLabel: "节点目标", showExecutionFields: true });
RefinementSummary();
AgentCapabilityPuzzle();
DemoCapabilityPuzzle();
RefinementCapabilityMap();
bindTimeline();
bindTimeline({ timelineSelector: "#demo-timeline", detailSelector: "#demo-detail-grid" });
bindTimeline({ timelineSelector: "#refinement-timeline", detailSelector: "#refinement-detail-grid" });
bindCapabilityPuzzle();
bindDemoCapabilityPuzzle();
bindPdfPreviewLinks();
bindImagePreview();
