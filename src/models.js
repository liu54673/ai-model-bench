// Model pricing data (USD per million tokens)
// Updated: May 2026

const MODELS = [
  // ── Xiaomi MiMo ──
  {
    provider: 'Xiaomi',
    name: 'MiMo-V2.5-Pro',
    context: '1M',
    inputPrice: 1.0,
    outputPrice: 3.0,
    note: 'MoE 1.02T params, Agent-optimized',
  },
  {
    provider: 'Xiaomi',
    name: 'MiMo-V2.5',
    context: '256K',
    inputPrice: 0.4,
    outputPrice: 1.2,
    note: 'General-purpose, strong coding',
  },
  {
    provider: 'Xiaomi',
    name: 'MiMo-V2-Pro',
    context: '1M',
    inputPrice: 1.0,
    outputPrice: 3.0,
    note: '256K context: $1/$3, 1M context: $2/$6',
  },
  {
    provider: 'Xiaomi',
    name: 'MiMo-V2-Omni',
    context: '256K',
    inputPrice: 0.4,
    outputPrice: 2.0,
    note: 'Multimodal (text + image + audio)',
  },

  // ── DeepSeek ──
  {
    provider: 'DeepSeek',
    name: 'DeepSeek-V4-Pro',
    context: '128K',
    inputPrice: 0.55,
    outputPrice: 2.19,
    note: 'Flagship MoE, strong reasoning',
  },
  {
    provider: 'DeepSeek',
    name: 'DeepSeek-V3',
    context: '128K',
    inputPrice: 0.27,
    outputPrice: 1.10,
    note: 'Cost-effective general model',
  },
  {
    provider: 'DeepSeek',
    name: 'DeepSeek-R1',
    context: '128K',
    inputPrice: 0.55,
    outputPrice: 2.19,
    note: 'Reasoning-specialized',
  },

  // ── Anthropic Claude ──
  {
    provider: 'Anthropic',
    name: 'Claude Opus 4.6',
    context: '200K',
    inputPrice: 15.0,
    outputPrice: 75.0,
    note: 'Most capable, complex tasks',
  },
  {
    provider: 'Anthropic',
    name: 'Claude Sonnet 4.6',
    context: '200K',
    inputPrice: 3.0,
    outputPrice: 15.0,
    note: 'Best balance of speed & quality',
  },
  {
    provider: 'Anthropic',
    name: 'Claude Haiku 4.5',
    context: '200K',
    inputPrice: 0.80,
    outputPrice: 4.0,
    note: 'Fast, lightweight tasks',
  },

  // ── OpenAI ──
  {
    provider: 'OpenAI',
    name: 'GPT-5.4',
    context: '256K',
    inputPrice: 5.0,
    outputPrice: 15.0,
    note: 'Latest flagship',
  },
  {
    provider: 'OpenAI',
    name: 'GPT-5.4-mini',
    context: '256K',
    inputPrice: 0.50,
    outputPrice: 2.0,
    note: 'Budget option',
  },

  // ── Google ──
  {
    provider: 'Google',
    name: 'Gemini 3.0 Pro',
    context: '1M',
    inputPrice: 2.5,
    outputPrice: 10.0,
    note: '1M native context window',
  },
  {
    provider: 'Google',
    name: 'Gemini 3.0 Flash',
    context: '1M',
    inputPrice: 0.30,
    outputPrice: 1.5,
    note: 'Fast, large context',
  },

  // ── MiniMax ──
  {
    provider: 'MiniMax',
    name: 'MiniMax-Hailuo-02',
    context: '128K',
    inputPrice: 0.50,
    outputPrice: 2.0,
    note: 'Multimodal, video generation',
  },
];

// Token Plan pricing (Xiaomi MiMo subscription)
const TOKEN_PLANS = [
  { tier: 'Lite', price: 39, credits: '60M', tasks: '~120', firstMonth: 34.32 },
  { tier: 'Standard', price: 99, credits: '200M', tasks: '~400', firstMonth: 87.12 },
  { tier: 'Pro', price: 329, credits: '700M', tasks: '~1400', firstMonth: 289.52 },
  { tier: 'Max', price: 659, credits: '1.6B', tasks: '~3200', firstMonth: 579.92 },
];

module.exports = { MODELS, TOKEN_PLANS };
