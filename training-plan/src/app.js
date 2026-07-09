const config = window.__AIGC_SURVEY_CONFIG__ || {};
const supabaseUrl = config.supabaseUrl || '';
const supabaseAnonKey = config.supabaseAnonKey || '';
const responseTable = config.responseTable || 'survey_responses';
const adminPassword = config.adminPassword || '';
const supabaseReady = Boolean(supabaseUrl && supabaseAnonKey);

const DRAFT_KEY = 'aigc_survey_draft';
const ADMIN_KEY = 'aigc_admin_unlocked';

const sections = [
  {
    id: 'basic',
    title: '模块一：基础信息',
    description: '了解岗位类型、工作年限和主要设计内容。',
    questions: [
      { id: 'role', number: 1, title: '你的岗位类型是？', type: 'radio', required: true, options: ['视频组', '平面组'] },
      { id: 'experience', number: 2, title: '你的设计工作年限是？', type: 'radio', required: true, options: ['1 年以内', '1–3 年', '3–5 年', '5–8 年', '8 年以上'] },
      { id: 'main_design_tasks', number: 3, title: '你平时主要负责哪些设计内容？', type: 'checkbox', required: true, options: ['品牌主视觉 / KV', '活动主视觉 / 海报 / Banner', '社交媒体物料', 'A+页面设计', '插画 / 图形创作', '包装 / 线下物料', '动效 / 视频相关', '产品上新主副图套版', '素材类生产', '其他（请填写）'] },
    ],
  },
  {
    id: 'usage',
    title: '模块二：AIGC 使用现状',
    description: '了解使用频率、工具、流程阶段和效率提升。',
    questions: [
      { id: 'aigc_frequency', number: 4, title: '你目前使用 AIGC 工具的频率是？', type: 'radio', required: true, options: ['几乎每天使用', '每周使用几次', '偶尔使用', '试过几次，但没有形成习惯', '基本没用过'] },
      { id: 'used_aigc_tools', number: 5, title: '你目前使用过哪些 AIGC 工具？', type: 'checkbox', required: true, options: ['ChatGPT / Claude / Gemini 等文本工具', 'Midjourney', 'ComfyUI', 'Lovart', '即梦 / 可灵 / 通义万相 / 文心一格等国产工具', 'TAPNOW / RHTV / Sora 类视频生成工具', 'Open Claw / Hermes Agent 等 AI 智能体', '其他（请填写）'] },
      { id: 'aigc_workflow_stages', number: 6, title: '你主要在设计流程的哪些阶段使用 AIGC？', type: 'checkbox', required: true, options: ['前期创意发散', '竞品 / 风格参考分析', 'Moodboard / 视觉方向探索', '草图 / 概念图生成', '场景图 / 模特图 / 合成素材等素材生产', '主视觉 / 插画 / 图形生成 / 字体设计', '图片修复 / 扩图 / 换背景 / 替换元素等编辑类应用场景', '高清放大图片 / 超分', 'A+页面版式设计', '批量图片处理等重复性工作', '动效 / 视频素材生成', '暂时没有固定使用场景'] },
      { id: 'efficiency_improvement', number: 7, title: '你觉得 AIGC 目前对你的工作效率提升程度如何？', type: 'radio', required: true, options: ['明显提升，已经成为日常工作流的一部分', '有一定提升，但还不稳定', '偶尔有帮助，整体提升有限', '基本没有提升', '反而增加了尝试成本'] },
      { id: 'recent_aigc_case', number: 8, title: '请举一个你最近使用 AIGC 解决实际设计问题的例子。', type: 'textarea', required: false, placeholder: '不强制填写，可简单描述一次实际使用经历。' },
    ],
  },
  {
    id: 'value',
    title: '模块三：实际价值与使用效果',
    description: '了解 AIGC 在跨境电商设计工作中的实际价值。',
    questions: [
      { id: 'aigc_helpful_points', number: 9, title: '你认为 AIGC 目前在跨境电商设计工作中最有帮助的地方是什么？', type: 'checkbox', required: true, options: ['快速生成产品主图、场景图创意方向', '提升广告素材（Banner、社媒图、广告图）产出效率', '快速探索不同市场或国家的视觉风格', '帮助完成产品卖点视觉化表达', '辅助搭建活动页、落地页视觉方案', '提高图片处理效率（抠图、扩图、换背景、修图等）', '快速生成设计参考和竞品风格素材', '帮助突破创意瓶颈，提供更多设计思路', '提升多语言、多市场素材制作效率', '降低重复性设计执行工作量', '其他（请填写）'] },
      { id: 'best_aigc_tasks', number: 10, title: '在你的实际工作中，AIGC 最适合处理哪些任务？', type: 'textarea', required: false, placeholder: '请尽量写具体，例如：活动主视觉前期风格探索、批量生成社媒配图、辅助写设计说明等。' },
      { id: 'output_usability', number: 11, title: '你认为 AIGC 目前产出的结果能达到什么程度？', type: 'radio', required: true, options: ['可以直接用于正式交付', '经过少量修改后可用于交付', '只能用于前期参考或灵感', '大多数时候不可用', '不确定'] },
      { id: 'biggest_value', number: 12, title: 'AIGC 对你最大的帮助更偏向哪一类？', type: 'radio', required: true, options: ['提高效率', '提升创意发散能力', '降低重复劳动', '帮助学习和理解新知识', '提高方案表达能力', '目前帮助不明显'] },
    ],
  },
  {
    id: 'barrier',
    title: '模块四：问题与卡点',
    description: '定位使用 AIGC 时遇到的主要问题和支持需求。',
    questions: [
      { id: 'pain_points', number: 13, title: '你在使用 AIGC 时遇到的主要问题有哪些？', type: 'checkbox', required: true, options: ['不知道适合用在哪些设计场景', '不会写 Prompt', '生成结果不稳定', '很难控制画面细节', '风格不符合品牌调性', '人物、文字、结构容易出错', '生成结果版权 / 合规风险不清楚', '工具太多，不知道该用哪个', '公司流程中没有明确使用规范', '和现有设计软件 / 工作流衔接不好', '效果不好时很难排查出问题', '学习成本较高', '其他（请填写）'] },
      { id: 'hardest_problem', number: 14, title: '你觉得目前 AIGC 最难解决的设计问题是什么？', type: 'textarea', required: false, placeholder: '例如：品牌风格一致性、精确控制画面细节、生成可直接交付的设计稿等。' },
      { id: 'reasons_not_use', number: 15, title: '哪些原因会让你不愿意在工作中使用 AIGC？', type: 'checkbox', required: true, options: ['试错时间太长', '结果不可控', '担心版权或合规问题', '担心质量不符合专业标准', '不知道如何和现有流程结合', '缺少公司内部案例参考', '缺少培训或方法指导', '没有合适的工具权限', '其他（请填写）'] },
      { id: 'desired_support', number: 16, title: '你目前最希望获得哪类支持？', type: 'checkbox', required: true, options: ['AIGC 工具使用培训', 'Prompt 写法逻辑 / 提示词 Agent', '针对视觉设计具体业务场景的案例 / SOP', '公司内部 AI 设计规范', '常用工具推荐和对比', '品牌风格一致性控制方法', 'Agent 协助完成重复性高的工作', '其他（请填写）'] },
    ],
  },
  {
    id: 'workflow',
    title: '模块五：对 AI 工作流的需求',
    description: '收集对 AI 工作流、AI 设计助手和内部资源的需求。',
    questions: [
      { id: 'workflow_priorities', number: 17, title: '如果要建立视觉设计 AI 工作流，你最希望它优先解决什么问题？', type: 'checkbox', required: true, maxSelections: 2, options: ['主副图套版', 'A+页面设计', '批量产出不同尺寸的设计物料', '辅助做视觉提案', '快速生成符合品牌规范的插画 / ICON / 背景素材 / 虚拟模特', '图片精修、扩图、替换元素', '统一品牌风格和视觉规范', '降低重复性执行工作', '其他（请填写）'] },
      { id: 'future_tasks', number: 18, title: '你希望 AIGC 未来可以帮你完成哪些具体设计任务？', type: 'textarea', required: false, placeholder: '例如：根据活动 brief 自动生成 3 个视觉方向，并输出参考图、色彩、字体建议。' },
      { id: 'ideal_ai_assistant_capabilities', number: 19, title: '你理想中的 AI 设计助手应该具备哪些能力？', type: 'checkbox', required: true, options: ['理解项目 brief', '理解品牌规范', '生成多套视觉方向', '根据反馈持续迭代', '自动生成提示词模板', '识别设计问题并给出优化建议', '知识库能匹配公司设计业务', '自动适配多尺寸物料', '能与 Lovart / ComfyUI / 素材库等工具衔接', '能自动化完成部分重复性高的工作', '其他（请填写）'] },
      { id: 'internal_resources', number: 20, title: '你希望公司内部提供哪些 AIGC 资源？', type: 'checkbox', required: true, options: ['工具账号 / 权限', '标准化 Prompt 模板', '视觉设计案例库', '品牌专属 AI 风格模型', '设计工作流 SOP', '培训课程', '内部经验分享会', 'AI 设计规范与风险说明', '其他（请填写）'] },
    ],
  },
  {
    id: 'feedback',
    title: '模块六：开放反馈',
    description: '留下对团队推进 AIGC 工具、流程、培训和试点的建议。',
    questions: [
      { id: 'team_biggest_problem', number: 21, title: '你认为目前团队在使用 AIGC 上最大的问题是什么？', type: 'textarea', required: true, placeholder: '请描述你观察到的团队层面问题，例如流程、工具、认知、协作、规范等。' },
      { id: 'suggestions', number: 22, title: '你有哪些关于 AIGC 工具、流程、培训或管理方式的建议？', type: 'textarea', required: false, placeholder: '例如：希望有统一工具入口、Prompt 模板库、案例分享会、版权合规说明等。' },
      { id: 'pilot_interest', number: 23, title: '你是否愿意参与后续 AIGC 设计工作流共创或试点？', type: 'radio', required: true, options: ['愿意', '可以了解一下', '暂时不考虑'] },
    ],
  },
];

const statQuestionIds = ['role', 'experience', 'aigc_frequency', 'used_aigc_tools', 'aigc_workflow_stages', 'aigc_helpful_points', 'output_usability', 'biggest_value', 'pain_points', 'reasons_not_use', 'desired_support', 'workflow_priorities', 'ideal_ai_assistant_capabilities', 'internal_resources', 'pilot_interest'];
const openFeedbackIds = ['recent_aigc_case', 'best_aigc_tasks', 'hardest_problem', 'future_tasks', 'team_biggest_problem', 'suggestions'];
const statTitles = {
  role: '岗位类型分布',
  experience: '设计工作年限分布',
  aigc_frequency: 'AIGC 使用频率分布',
  used_aigc_tools: '常用 AIGC 工具排行',
  aigc_workflow_stages: 'AIGC 使用流程阶段排行',
  aigc_helpful_points: 'AIGC 主要帮助排行',
  output_usability: 'AIGC 产出可用程度分布',
  biggest_value: 'AIGC 最大帮助类型分布',
  pain_points: '主要问题卡点排行',
  reasons_not_use: '不愿使用 AIGC 的原因排行',
  desired_support: '最希望获得的支持排行',
  workflow_priorities: '希望 AI 工作流优先解决的问题排行',
  ideal_ai_assistant_capabilities: '理想 AI 设计助手能力排行',
  internal_resources: '公司内部 AIGC 资源需求排行',
  pilot_interest: '是否愿意参与后续共创或试点分布',
};

const allQuestions = sections.flatMap((section) => section.questions.map((question) => ({ ...question, sectionTitle: section.title })));
const questionMap = new Map(allQuestions.map((question) => [question.id, question]));
const choiceTypes = new Set(['radio', 'checkbox']);

let route = getRoute();
let step = 0;
let answers = loadDraft() || createInitialAnswers();
let errors = {};
let submitting = false;
let adminRows = [];
let adminLoaded = false;
let adminLoading = false;
let adminError = '';

function getRoute() {
  if (window.__TRAINING_PLAN_STANDALONE__) return '/training-plan';
  const hashRoute = window.location.hash.replace('#', '');
  if (hashRoute) return hashRoute;
  return window.location.pathname === '/' ? '/' : window.location.pathname;
}

function isOtherOption(option = '') {
  return option.includes('其他');
}

function emptyAnswer(question) {
  if (question.type === 'checkbox') return { value: [], otherText: '' };
  if (question.type === 'radio') return { value: '', otherText: '' };
  return { value: '' };
}

function createInitialAnswers() {
  return Object.fromEntries(allQuestions.map((question) => [question.id, emptyAnswer(question)]));
}

function normalizeText(value) {
  return String(value || '').trim();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function icon(name) {
  const icons = { back: '←', next: '→', chart: '▥', check: '✓', download: '⇩', file: '□', home: '⌂', lock: '●', plan: '✦', send: '↑', shield: '◇', users: '◎' };
  return `<span class="icon" aria-hidden="true">${icons[name] || ''}</span>`;
}

function navigate(nextRoute) {
  if (window.__TRAINING_PLAN_STANDALONE__) {
    route = '/training-plan';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
    return;
  }
  history.pushState({}, '', nextRoute);
  route = nextRoute;
  render();
}

window.addEventListener('popstate', () => {
  route = getRoute();
  render();
});

window.addEventListener('hashchange', () => {
  route = getRoute();
  render();
});

function shell(content) {
  return `
    <div class="app-shell ${route === '/training-plan' ? 'report-shell' : ''}">
      <header class="topbar">
        <button class="brand" type="button" data-nav="/">
          <span class="brand-mark">AI</span>
          <span>视觉设计部门 AIGC 调研</span>
        </button>
        <nav class="top-nav">
          <button type="button" data-nav="/training-plan">${icon('plan')}培训计划</button>
        </nav>
      </header>
      ${content}
    </div>
  `;
}

function render() {
  const app = document.getElementById('root');
  if (route === '/survey') app.innerHTML = shell(renderSurvey());
  else if (route === '/success') app.innerHTML = shell(renderSuccess());
  else if (route === '/admin') app.innerHTML = shell(renderAdmin());
  else if (route === '/training-plan') app.innerHTML = shell(renderTrainingPlan());
  else app.innerHTML = shell(renderHome());
  bindGlobal();
  if (route === '/survey') bindSurvey();
  if (route === '/admin') bindAdmin();
}

function bindGlobal() {
  document.querySelectorAll('[data-nav]').forEach((button) => {
    button.addEventListener('click', () => navigate(button.dataset.nav));
  });
}

function renderHome() {
  return `
    <main class="home-grid">
      <section class="intro">
        <div class="eyebrow">匿名问卷 · 预计 5–8 分钟 · 无对错之分</div>
        <h1>视觉设计部门 AIGC 使用与需求调研</h1>
        <p>了解团队 AIGC 使用现状、问题卡点和未来需求，为后续优化 AI 设计工作流提供依据。</p>
        <p>本调研用于了解视觉设计团队在 AIGC 工具上的使用现状、实际价值、问题卡点和未来需求。调研结果将用于后续优化 AI 设计工作流、制定培训内容、沉淀案例方法，并帮助团队更高效地将 AIGC 应用于日常设计工作。</p>
        <p>本问卷为匿名问卷，不收集姓名、联系方式等个人信息，请根据真实体验填写。</p>
        <div class="hero-actions">
          <button class="primary" type="button" data-nav="/survey">${icon('file')}开始填写</button>
        </div>
      </section>
      <section class="snapshot" aria-label="调研结构概览">
        ${sections.map((section, index) => `
          <div class="snapshot-row">
            <span>${String(index + 1).padStart(2, '0')}</span>
            <div><strong>${escapeHtml(section.title)}</strong><small>${section.questions.length} 题</small></div>
          </div>
        `).join('')}
      </section>
    </main>
  `;
}

const trainingData = {
  surveyUrl: 'https://ougoyb6ozf6u.space.minimaxi.com',
  baseStats: [
    { value: '16', label: '份有效反馈' },
    { value: '平面组 / 视频组', label: '覆盖岗位' },
    { value: '多数成员', label: '已在日常工作中使用 AIGC' },
    { value: '第 18 题', label: '明确后续业务落地优先方向' },
  ],
  priorityTasks: [
    {
      title: 'AI 模特图与拍摄素材补充',
      meta: '第 18 题重点反馈',
      items: ['AI 模特外拍图', 'AI 模特白底棚拍图', 'A+ 头图', '多场景轮播图', '广告图', '亚马逊主图批量制作', '更真实的模特人物质感', '多角度一致性画面'],
      description: '主要解决模特素材不足、外拍场景难实现、棚拍图和多场景图制作成本高的问题。',
    },
    {
      title: '主副图 / A+ 套版',
      meta: '标准化高频任务',
      items: ['主副图套版', 'A+ 套版', '亚马逊主图批量制作', '欧英加多语言替换', '重复性设计工作'],
      description: '主要解决重复排版、模板套用、语言替换和批量出图等高频重复工作。',
    },
    {
      title: '创意营销图与新链接风格参考',
      meta: '创意与风格探索',
      items: ['创意性图片', '营销活动图', '社媒帖子', '世界杯活动图类似场景', '新链接设计风格参考', '灵感启发'],
      description: '主要用于活动前期风格探索、创意参考、社媒内容和新品页面视觉方向探索。',
    },
    {
      title: '视频生成、分镜辅助与自动剪辑',
      meta: '视频方向辅助',
      items: ['根据脚本生成视频', '自动剪辑', '视频场景化表达', '无法实拍画面补充', '特殊机位视角', '多角度一致性可用分镜'],
      description: '视频方向目前更适合作为辅助工具，用于脚本创意、分镜参考、特殊场景补充和局部素材生成。',
    },
  ],
  blockers: [
    {
      title: '工具和 Prompt 方法不统一',
      items: ['不知道每个工具适合做什么', '不会精准写 Prompt', '指令写不好，输出结果不满意', '缺少统一提示词规范', '缺少同类物料的 Prompt 模板'],
      response: '团队使用方式仍偏个人试错，缺少统一工具地图和 Prompt 方法。',
    },
    {
      title: '生成结果不稳定，细节难控制',
      items: ['生成效果不稳定', '画面细节难以把控', '精准修改画面细节困难', '人物 / 文字 / 结构容易出错', '商标字体模糊乱码', '画面清晰度不足', 'AI 感太强'],
      response: 'AIGC 可以辅助生成，但正式交付前仍需要清晰的修图方法和质检标准。',
    },
    {
      title: '品牌一致性和产品还原度不足',
      items: ['品牌调性不统一', '社媒 AI 素材可能降低品牌真实感', '直接换头 / 换裤子导致图片重复且不真实', '产品图案 / 面料肌理不准确', '裤子面料细节不一致', '复杂短裤花型难还原', '多角度画面同步困难'],
      response: '服装类目不能只看画面好不好看，还要检查品牌调性、产品细节和多角度一致性。',
    },
    {
      title: '缺少 SOP、素材库和团队经验沉淀',
      items: ['停留在零散试用，没法规模化落地', '没有成熟 SOP 流程', '生成好的素材没有放入素材库', '团队之间缺少信息交换', '优质方法没有共享', '缺少案例分享会', '缺少版权合规培训'],
      response: '如果没有 SOP、素材库、案例库和 Prompt 模板库，AIGC 很难从个人工具变成团队能力。',
    },
  ],
  trainingTracks: [
    {
      kicker: '01',
      title: '工具的使用',
      problem: ['工具选择不清晰', 'Prompt 方法不统一', '输出结果不稳定', '失败后不知道怎么调整', '公司内部 AI 账号使用不清楚'],
      content: ['AIGC 工具地图与常用工具能力对比', '公司内部 AI 账号说明与不同业务场景下的工具选择', 'Prompt 基础结构，图片生成 / 修图 / 扩图 / 换背景 / 放大工具使用', '视频生成与视频辅助工具、多语言翻译工具、常见失败原因排查、版权与合规基础说明'],
      output: ['工具使用地图', '常用工具推荐表', 'Prompt 基础模板', '公司内部 AI 账号使用说明', '工具适用场景说明', '常见问题排查表'],
    },
    {
      kicker: '02',
      title: '标准化业务自动化',
      problem: ['AI 模特图生成', 'AI 模特白底棚拍图', 'AI 模特外拍图', '主副图套版', 'A+ 套版', '亚马逊主图批量制作', '多语言版本替换', '批量出图与产品替换'],
      content: ['标准化业务如何拆流程，输入素材如何准备，模板和工作流如何选择', '如何通过 Agent 或 ComfyUI 批量处理，并减少重复生成', '如何检查产品图案 / 面料 / 商标 / 花型准确性', '明确哪些环节可以自动化、哪些环节必须人工复核，以及什么时候停止 AI 试错转为人工处理'],
      output: ['模特换装工作流', 'AI 模特图生成流程', '主副图套版测试流程', 'A+ 套版测试流程', '多语言版本替换流程', '标准化业务自动化清单', '自动化结果质检表', '人工复核清单'],
    },
    {
      kicker: '03',
      title: '非标准化业务 SOP',
      problem: ['活动主视觉', '创意营销图', '社媒帖子', '新链接设计风格参考', '新品上新页面视觉方向', '视频脚本 / 分镜辅助', '无法实拍场景补充', '自动剪辑方向探索'],
      content: ['如何用 AI 拆解 Brief、提炼产品卖点、做活动前期风格探索', '如何生成 Moodboard、视觉方向、场景图 / 插画 / 字体 / Icon', '如何判断品牌一致性和真实感，避免 AI 感过强，控制社媒素材品牌调性', '如何用 AI 辅助脚本润色、创意拓展和分镜参考，并沉淀案例和模板'],
      output: ['Banner 设计 SOP', 'A+ 页面设计 SOP', '活动主视觉 SOP', '社媒素材使用建议', '新链接风格参考流程', '视频 AI 辅助流程说明', '风格参考库', '案例库', 'Prompt 模板库', '设计复盘模板'],
    },
  ],
};

function pillList(items) {
  return items.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
}

function inlineList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function renderTrainingPlan() {
  return `
    <main class="training-page">
      <section class="training-hero" aria-label="团队内部 AIGC 培训计划">
        <div class="hero-copy">
          <p class="report-eyebrow">二级汇报页 · 基于 2026-06-07 CSV 调研与培训计划文档</p>
          <h1>团队内部 AIGC 培训计划</h1>
          <p>基于调研结果，推进 AIGC 从个人试用到业务落地。</p>
          <p>本次培训计划基于团队 AIGC 调研结果制定。调研显示，团队已经在日常工作中使用 AIGC，但目前仍主要停留在个人试用和零散探索阶段。</p>
          <p>从反馈来看，团队的核心需求不是“了解 AI 是什么”，而是希望 AIGC 能真正解决具体业务任务，例如 AI 模特图、主副图 / A+ 套版、多语言替换、创意营销图、风格参考和视频辅助。</p>
          <div class="hero-directions">
            <span>工具的使用</span>
            <span>标准化业务自动化</span>
            <span>非标准化业务 SOP</span>
          </div>
        </div>
        <div class="survey-entry">
          <div class="survey-card-copy">
            <span>调研入口</span>
            <strong>AIGC 团队调研问卷</strong>
            <small>${escapeHtml(trainingData.surveyUrl)}</small>
            <a href="${trainingData.surveyUrl}" target="_blank" rel="noreferrer">查看调研页面</a>
          </div>
          <div class="report-stats" aria-label="基础数据">
            ${trainingData.baseStats.map((stat) => `
              <article>
                <strong>${escapeHtml(stat.value)}</strong>
                <span>${escapeHtml(stat.label)}</span>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="insight-panel report-section" aria-label="调研洞察">
        <div class="panel-heading">
          <span>调研洞察</span>
          <h2>团队想让 AIGC 解决什么，以及现在卡在哪里</h2>
          <p>这一块直接用左右两栏呈现：左侧是团队希望 AIGC 优先落地的业务任务，右侧是当前落地的主要卡点。</p>
        </div>
        <div class="insight-columns">
          <div class="insight-column">
            <h3>团队希望 AIGC 优先解决的业务任务</h3>
            <div class="task-grid">
              ${trainingData.priorityTasks.map((task) => `
                <article class="task-card">
                  <small>${escapeHtml(task.meta)}</small>
                  <strong>${escapeHtml(task.title)}</strong>
                  <div class="task-tags">${pillList(task.items)}</div>
                  <p>${escapeHtml(task.description)}</p>
                </article>
              `).join('')}
            </div>
          </div>
          <div class="insight-column">
            <h3>当前 AIGC 落地的主要卡点</h3>
            <div class="blocker-list">
              ${trainingData.blockers.map((blocker) => `
                <article>
                  <strong>${escapeHtml(blocker.title)}</strong>
                  ${inlineList(blocker.items)}
                  <p><b>对应问题：</b>${escapeHtml(blocker.response)}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="training-solution report-section" aria-label="培训方案">
        <div class="panel-heading">
          <span>培训方案</span>
          <h2>三个方向，对应解决“任务需求”和“落地问题”</h2>
          <p>培训方案把上面的业务任务和卡点收束为三张大卡片：工具、标准化自动化、非标准化 SOP。</p>
        </div>
        <div class="track-grid">
          ${trainingData.trainingTracks.map((track) => `
            <article class="track-card">
              <small>${escapeHtml(track.kicker)}</small>
              <h3>${escapeHtml(track.title)}</h3>
              <div class="track-block">
                <h4>${track.kicker === '01' ? '解决什么问题' : '解决什么任务'}</h4>
                ${inlineList(track.problem)}
              </div>
              <div class="track-block">
                <h4>培训内容</h4>
                ${inlineList(track.content)}
              </div>
              <div class="track-block">
                <h4>输出物</h4>
                <div class="output-list">${pillList(track.output)}</div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="training-summary report-section" aria-label="底部总结">
        <div>
          <span>底部总结</span>
          <h2>培训目标：从个人试用到业务落地</h2>
        </div>
        <p>本次调研说明，团队对 AIGC 的需求已经非常具体。大家希望它解决的不是抽象的“提效”，而是 AI 模特图、主副图 / A+ 套版、多语言替换、创意营销图、新链接风格参考和视频辅助等真实业务任务。</p>
        <p>但当前落地仍然卡在工具选择、Prompt 方法、出图稳定性、品牌一致性、产品还原度、SOP 和素材沉淀上。因此，后续培训将围绕工具的使用、标准化业务自动化、非标准化业务 SOP 三个方向推进。</p>
        <strong>最终目标：让 AIGC 从个人零散试用，逐步转化为团队可复用的设计生产能力。</strong>
      </section>
    </main>
  `;
}

function renderSurvey() {
  const section = sections[step];
  const progress = Math.round(((step + 1) / sections.length) * 100);
  return `
    <main class="survey-layout">
      <aside class="stepper" aria-label="问卷模块">
        <div class="progress-label"><span>当前步骤 ${step + 1} / ${sections.length}</span><strong>${progress}%</strong></div>
        <div class="progress-track"><div style="width:${progress}%"></div></div>
        ${sections.map((item, index) => `
          <button class="${index === step ? 'active' : ''}" type="button" data-step="${index}">
            <span>${index + 1}</span>${escapeHtml(item.title)}
          </button>
        `).join('')}
      </aside>
      <section class="form-panel">
        <div class="section-head">
          <p>${escapeHtml(section.description)}</p>
          <h2>${escapeHtml(section.title)}</h2>
        </div>
        <div class="questions">${section.questions.map(renderQuestion).join('')}</div>
        ${errors.submit ? `<div class="submit-error">${escapeHtml(errors.submit)}</div>` : ''}
        <div class="form-actions">
          <button class="secondary" type="button" data-prev ${step === 0 ? 'disabled' : ''}>${icon('back')}上一步</button>
          ${step < sections.length - 1
            ? `<button class="primary" type="button" data-next>下一步${icon('next')}</button>`
            : `<button class="primary" type="button" data-submit ${submitting ? 'disabled' : ''}>${icon('send')}${submitting ? '提交中' : '提交'}</button>`}
        </div>
      </section>
    </main>
  `;
}

function renderQuestion(question) {
  const answer = answers[question.id] || emptyAnswer(question);
  const selectedOther = question.type === 'checkbox' ? answer.value.some(isOtherOption) : choiceTypes.has(question.type) && isOtherOption(answer.value || '');
  return `
    <fieldset class="question ${errors[question.id] ? 'has-error' : ''}" data-question="${question.id}">
      <legend><span>${question.number}</span>${escapeHtml(question.title)}${question.required ? '<em>必填</em>' : ''}${question.maxSelections ? `<em>最多选 ${question.maxSelections} 个</em>` : ''}</legend>
      ${question.type === 'radio' ? renderRadio(question, answer) : ''}
      ${question.type === 'checkbox' ? renderCheckbox(question, answer) : ''}
      ${selectedOther ? `<input class="other-input" type="text" value="${escapeHtml(answer.otherText || '')}" placeholder="请填写自定义内容" data-other="${question.id}" />` : ''}
      ${question.type === 'textarea' ? `<textarea rows="4" placeholder="${escapeHtml(question.placeholder || '')}" data-text="${question.id}">${escapeHtml(answer.value || '')}</textarea>` : ''}
      ${errors[question.id] ? `<div class="field-error">${escapeHtml(errors[question.id])}</div>` : ''}
    </fieldset>
  `;
}

function renderRadio(question, answer) {
  return `<div class="option-grid">${question.options.map((option) => `
    <label class="option ${answer.value === option ? 'selected' : ''}">
      <input type="radio" name="${question.id}" value="${escapeHtml(option)}" ${answer.value === option ? 'checked' : ''} data-radio="${question.id}" />
      <span>${escapeHtml(option)}</span>
    </label>
  `).join('')}</div>`;
}

function renderCheckbox(question, answer) {
  return `<div class="option-grid">${question.options.map((option) => `
    <label class="option ${answer.value.includes(option) ? 'selected' : ''}">
      <input type="checkbox" value="${escapeHtml(option)}" ${answer.value.includes(option) ? 'checked' : ''} data-checkbox="${question.id}" />
      <span>${escapeHtml(option)}</span>
    </label>
  `).join('')}</div>`;
}

function bindSurvey() {
  document.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      step = Number(button.dataset.step);
      errors = {};
      render();
    });
  });
  document.querySelector('[data-prev]')?.addEventListener('click', () => {
    step = Math.max(step - 1, 0);
    errors = {};
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  });
  document.querySelector('[data-next]')?.addEventListener('click', () => {
    const nextErrors = validateSection(sections[step], answers);
    if (Object.keys(nextErrors).length) {
      errors = nextErrors;
      render();
      return;
    }
    step = Math.min(step + 1, sections.length - 1);
    errors = {};
    saveDraft();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  });
  document.querySelector('[data-submit]')?.addEventListener('click', submitSurvey);
  document.querySelectorAll('[data-radio]').forEach((input) => {
    input.addEventListener('change', () => {
      const id = input.dataset.radio;
      answers[id] = { ...answers[id], value: input.value };
      delete errors[id];
      saveDraft();
      render();
    });
  });
  document.querySelectorAll('[data-checkbox]').forEach((input) => {
    input.addEventListener('change', () => {
      const id = input.dataset.checkbox;
      const question = questionMap.get(id);
      const current = answers[id].value;
      if (input.checked && question?.maxSelections && current.length >= question.maxSelections) {
        errors[id] = `这道题最多选择 ${question.maxSelections} 个选项。`;
        render();
        return;
      }
      answers[id] = { ...answers[id], value: input.checked ? [...current, input.value] : current.filter((item) => item !== input.value) };
      delete errors[id];
      saveDraft();
      render();
    });
  });
  document.querySelectorAll('[data-text]').forEach((input) => {
    input.addEventListener('input', () => {
      const id = input.dataset.text;
      answers[id] = { ...answers[id], value: input.value };
      delete errors[id];
      saveDraft();
    });
  });
  document.querySelectorAll('[data-other]').forEach((input) => {
    input.addEventListener('input', () => {
      const id = input.dataset.other;
      answers[id] = { ...answers[id], otherText: input.value };
      delete errors[id];
      saveDraft();
    });
  });
}

function validateSection(section, currentAnswers) {
  const nextErrors = {};
  section.questions.forEach((question) => {
    const answer = currentAnswers[question.id] || emptyAnswer(question);
    const value = answer.value;
    const missingRequired = question.required && ((Array.isArray(value) && value.length === 0) || (!Array.isArray(value) && !normalizeText(value)));
    const selectedOther = question.type === 'checkbox' ? value.some(isOtherOption) : isOtherOption(value || '');
    const tooManySelected = question.maxSelections && Array.isArray(value) && value.length > question.maxSelections;
    if (missingRequired) nextErrors[question.id] = '这道题需要填写后再继续。';
    else if (tooManySelected) nextErrors[question.id] = `这道题最多选择 ${question.maxSelections} 个选项。`;
    else if (selectedOther && !normalizeText(answer.otherText)) nextErrors[question.id] = '选择“其他（请填写）”后，请补充自定义内容。';
  });
  return nextErrors;
}

async function submitSurvey() {
  const allErrors = sections.reduce((acc, section) => ({ ...acc, ...validateSection(section, answers) }), {});
  if (Object.keys(allErrors).length) {
    errors = allErrors;
    const firstError = allQuestions.find((question) => allErrors[question.id]);
    step = Math.max(sections.findIndex((section) => section.questions.some((question) => question.id === firstError.id)), 0);
    render();
    return;
  }
  submitting = true;
  errors = {};
  render();
  try {
    await saveResponse({ answers });
    clearDraft();
    answers = createInitialAnswers();
    step = 0;
    navigate('/success');
  } catch (error) {
    errors = { submit: error.message || '提交失败，请稍后重试。' };
    render();
  } finally {
    submitting = false;
  }
}

function renderSuccess() {
  return `
    <main class="success-page">
      <div class="status-icon">${icon('check')}</div>
      <h1>提交成功，感谢你的反馈</h1>
      <p>你的反馈将帮助我们更好地了解视觉设计团队的 AIGC 使用情况，并为后续 AI 设计工作流优化提供方向。</p>
      <p>本问卷为匿名提交，结果仅用于整体统计和需求分析。</p>
      <div class="hero-actions"><button class="secondary" type="button" data-nav="/">${icon('home')}返回首页</button></div>
    </main>
  `;
}

function renderAdmin() {
  const unlocked = sessionStorage.getItem(ADMIN_KEY) === '1';
  if (!unlocked) {
    return `
      <main class="admin-login">
        <form data-login>
          <div class="status-icon">${icon('lock')}</div>
          <h1>后台访问</h1>
          <p>请输入后台密码查看统计、反馈和导出数据。</p>
          <input type="password" placeholder="后台密码" data-password />
          ${adminError ? `<div class="field-error">${escapeHtml(adminError)}</div>` : ''}
          <button class="primary" type="submit">${icon('shield')}进入后台</button>
        </form>
      </main>
    `;
  }
  if (!adminLoaded && !adminLoading) loadRows();
  const stats = buildStats(adminRows);
  const openFeedback = buildOpenFeedback(adminRows);
  const topPainPoint = getTopPainPoint(adminRows);
  return `
    <main class="admin-page">
      <div class="admin-head">
        <div><p>共 ${adminRows.length} 份提交</p><h1>后台统计</h1></div>
        <div class="admin-actions">
          <button class="secondary" type="button" data-refresh ${adminLoading ? 'disabled' : ''}>${icon('chart')}${adminLoading ? '刷新中' : '刷新'}</button>
          <button class="primary" type="button" data-export ${adminRows.length === 0 ? 'disabled' : ''}>${icon('download')}导出 CSV</button>
        </div>
      </div>
      ${!supabaseReady ? '<div class="notice">未配置 Supabase。正式问卷数据必须保存到 Supabase，localStorage 仅用于填写中的草稿。</div>' : ''}
      ${adminError ? `<div class="submit-error">${escapeHtml(adminError)}</div>` : ''}
      ${adminRows.length === 0 && !adminLoading ? '<div class="empty">暂无问卷数据。</div>' : ''}
      <section class="metric-grid">
        ${metric('users', '总提交人数', adminRows.length)}
        ${metric('chart', '高频使用 AIGC 人数', countHighFrequency(adminRows))}
        ${metric('check', '愿意参与试点人数', countPilotInterest(adminRows))}
        ${metric('file', '最主要卡点', topPainPoint || '暂无')}
      </section>
      <section class="admin-section">
        <h2>基础统计</h2>
        <div class="stats-grid">
          ${stats.map((stat) => `
            <div class="stat-card">
              <h3>${escapeHtml(stat.title)}</h3>
              ${stat.items.map((item) => `
                <div class="bar-row">
                  <div><span>${escapeHtml(item.label)}</span><strong>${item.count}</strong></div>
                  <div class="bar-track"><div style="width:${item.percent}%"></div></div>
                </div>
              `).join('')}
              ${stat.otherTexts.length ? `<div class="other-list"><strong>其他填写</strong>${stat.otherTexts.map((text) => `<p>${escapeHtml(text)}</p>`).join('')}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      <section class="admin-section">
        <h2>开放题反馈</h2>
        <div class="feedback-list">
          ${openFeedback.map((item) => `
            <article>
              <small>${escapeHtml(formatDate(item.created_at))} · 第 ${item.number} 题</small>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.text)}</p>
            </article>
          `).join('') || '<div class="empty">暂无开放题反馈。</div>'}
        </div>
      </section>
    </main>
  `;
}

function metric(iconName, label, value) {
  return `<div class="metric">${icon(iconName)}<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div></div>`;
}

function bindAdmin() {
  document.querySelector('[data-login]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const password = document.querySelector('[data-password]').value;
    if (password === adminPassword) {
      sessionStorage.setItem(ADMIN_KEY, '1');
      adminError = '';
      render();
    } else {
      adminError = '密码不正确，请重试。';
      render();
    }
  });
  document.querySelector('[data-refresh]')?.addEventListener('click', () => loadRows(true));
  document.querySelector('[data-export]')?.addEventListener('click', () => downloadCsv(adminRows));
}

async function saveResponse(payload) {
  if (!supabaseReady) {
    throw new Error('未配置 Supabase，无法正式提交问卷。请配置 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY。');
  }
  const response = await fetch(`${supabaseUrl}/rest/v1/${responseTable}`, {
    method: 'POST',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(await response.text());
}

async function fetchResponses() {
  if (!supabaseReady) return [];
  const response = await fetch(`${supabaseUrl}/rest/v1/${responseTable}?select=*&order=created_at.desc`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function loadRows(force = false) {
  if (adminLoading) return;
  adminLoading = true;
  if (force) adminLoaded = false;
  adminError = '';
  render();
  try {
    adminRows = await fetchResponses();
    adminLoaded = true;
  } catch (error) {
    adminError = error.message || '读取失败，请检查 Supabase 配置。';
  } finally {
    adminLoading = false;
    render();
  }
}

function loadDraft() {
  try {
    const parsed = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (!parsed || !parsed.answers) return null;
    return { ...createInitialAnswers(), ...parsed.answers };
  } catch {
    return null;
  }
}

function saveDraft() {
  localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, updatedAt: new Date().toISOString() }));
}

function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}

function getAnswerValues(row, questionId) {
  const answer = row.answers?.[questionId];
  if (!answer) return [];
  const value = answer.value;
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
}

function answerToText(answer, question) {
  if (!answer) return '';
  if (question.type === 'checkbox') {
    const values = Array.isArray(answer.value) ? answer.value : [];
    return values.map((item) => (isOtherOption(item) && answer.otherText ? `${item}：${answer.otherText}` : item)).join('；');
  }
  if (question.type === 'radio') {
    return isOtherOption(answer.value) && answer.otherText ? `${answer.value}：${answer.otherText}` : answer.value || '';
  }
  return answer.value || '';
}

function buildStats(rows) {
  return statQuestionIds.map((id) => {
    const question = questionMap.get(id);
    const counts = new Map(question.options.map((option) => [option, 0]));
    const otherTexts = [];
    rows.forEach((row) => {
      const answer = row.answers?.[id];
      const values = getAnswerValues(row, id);
      values.forEach((value) => {
        counts.set(value, (counts.get(value) || 0) + 1);
        if (isOtherOption(value) && normalizeText(answer?.otherText)) otherTexts.push(answer.otherText);
      });
    });
    const max = Math.max(...counts.values(), 1);
    return {
      id,
      title: statTitles[id],
      items: [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([label, count]) => ({ label, count, percent: Math.round((count / max) * 100) })),
      otherTexts,
    };
  });
}

function buildOpenFeedback(rows) {
  return rows.flatMap((row) => openFeedbackIds
    .map((id) => {
      const question = questionMap.get(id);
      return {
        key: `${row.id}-${id}`,
        created_at: row.created_at,
        number: question.number,
        title: question.title,
        text: normalizeText(row.answers?.[id]?.value),
      };
    })
    .filter((item) => item.text));
}

function countHighFrequency(rows) {
  return rows.filter((row) => ['几乎每天使用', '每周使用几次'].includes(row.answers?.aigc_frequency?.value)).length;
}

function countPilotInterest(rows) {
  return rows.filter((row) => row.answers?.pilot_interest?.value === '愿意').length;
}

function getTopPainPoint(rows) {
  const counts = new Map();
  rows.forEach((row) => {
    getAnswerValues(row, 'pain_points').forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
  });
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return top ? `${top[0]}：${top[1]} 人` : '';
}

function formatDate(value) {
  if (!value) return '未知时间';
  return new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(value));
}

function csvEscape(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

function downloadCsv(rows) {
  const headers = ['提交 ID', '提交时间', ...allQuestions.map((question) => `${question.number}. ${question.title}`)];
  const body = rows.map((row) => [row.id || '', formatDate(row.created_at), ...allQuestions.map((question) => answerToText(row.answers?.[question.id], question))]);
  const csv = [headers, ...body].map((line) => line.map(csvEscape).join(',')).join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `aigc-survey-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

render();
