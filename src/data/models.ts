export const ENABLE_AFFILIATE_CARDS = false;

export const SITE_LAST_UPDATED = '2026-12-17';
export const SITE_UPDATED_DISPLAY = 'Dec 17, 2026';

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  contextWindow: number;
  inputPer1M: number;
  outputPer1M: number;
  cachedInputPer1M: number;
  category: 'frontier' | 'reasoning' | 'fast' | 'open-weights';
  officialPricingUrl: string;
  notes: string;
}

export const MODELS: AIModel[] = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    contextWindow: 128000,
    inputPer1M: 2.5,
    outputPer1M: 10.0,
    cachedInputPer1M: 1.25,
    category: 'frontier',
    officialPricingUrl: 'https://openai.com/api/pricing/',
    notes: 'Multimodal flagship model with 50% prompt-cache discount.'
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o mini',
    provider: 'OpenAI',
    contextWindow: 128000,
    inputPer1M: 0.15,
    outputPer1M: 0.6,
    cachedInputPer1M: 0.075,
    category: 'fast',
    officialPricingUrl: 'https://openai.com/api/pricing/',
    notes: 'High-throughput model for classification, extraction, and support routing.'
  },
  {
    id: 'o3-mini',
    name: 'OpenAI o3-mini',
    provider: 'OpenAI',
    contextWindow: 200000,
    inputPer1M: 1.1,
    outputPer1M: 4.4,
    cachedInputPer1M: 0.55,
    category: 'reasoning',
    officialPricingUrl: 'https://openai.com/api/pricing/',
    notes: 'STEM and coding reasoning model with configurable reasoning effort.'
  },
  {
    id: 'claude-3-7-sonnet',
    name: 'Claude 3.7 Sonnet',
    provider: 'Anthropic',
    contextWindow: 200000,
    inputPer1M: 3.0,
    outputPer1M: 15.0,
    cachedInputPer1M: 0.3,
    category: 'frontier',
    officialPricingUrl: 'https://www.anthropic.com/pricing',
    notes: 'Strongest coding/agent model with up to 90% prompt-cache read discount.'
  },
  {
    id: 'claude-3-5-haiku',
    name: 'Claude 3.5 Haiku',
    provider: 'Anthropic',
    contextWindow: 200000,
    inputPer1M: 0.8,
    outputPer1M: 4.0,
    cachedInputPer1M: 0.08,
    category: 'fast',
    officialPricingUrl: 'https://www.anthropic.com/pricing',
    notes: 'Low-latency Anthropic tier with 90% cache-read savings.'
  },
  {
    id: 'gemini-2-5-pro',
    name: 'Gemini 2.5 Pro',
    provider: 'Google',
    contextWindow: 1000000,
    inputPer1M: 1.25,
    outputPer1M: 10.0,
    cachedInputPer1M: 0.31,
    category: 'frontier',
    officialPricingUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    notes: '1M context window reasoning & multimodal flagship (<=200K tier).'
  },
  {
    id: 'gemini-2-0-flash',
    name: 'Gemini 2.0 Flash',
    provider: 'Google',
    contextWindow: 1000000,
    inputPer1M: 0.1,
    outputPer1M: 0.4,
    cachedInputPer1M: 0.025,
    category: 'fast',
    officialPricingUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    notes: 'Ultra-low-cost 1M context workhorse for high-volume pipelines.'
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek-V3',
    provider: 'DeepSeek',
    contextWindow: 64000,
    inputPer1M: 0.27,
    outputPer1M: 1.1,
    cachedInputPer1M: 0.07,
    category: 'open-weights',
    officialPricingUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
    notes: 'MoE open-weights model with aggressive cache-hit pricing.'
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1',
    provider: 'DeepSeek',
    contextWindow: 64000,
    inputPer1M: 0.55,
    outputPer1M: 2.19,
    cachedInputPer1M: 0.14,
    category: 'reasoning',
    officialPricingUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
    notes: 'Open-weights chain-of-thought reasoning model.'
  },
  {
    id: 'llama-3-3-70b',
    name: 'Llama 3.3 70B',
    provider: 'Meta (Hosted)',
    contextWindow: 128000,
    inputPer1M: 0.23,
    outputPer1M: 0.4,
    cachedInputPer1M: 0.23,
    category: 'open-weights',
    officialPricingUrl: 'https://www.llama.com/',
    notes: 'Open-weights 70B model suitable for self-hosting or serverless inference.'
  }
];

export const FLAGSHIP_COMPARE_SLUGS = [
  'claude-3-7-sonnet-vs-gpt-4o',
  'claude-3-7-sonnet-vs-deepseek-r1',
  'gemini-2-0-flash-vs-gpt-4o',
  'deepseek-v3-vs-gpt-4o-mini',
  'deepseek-v3-vs-gpt-4o',
  'claude-3-7-sonnet-vs-gemini-2-5-pro',
  'deepseek-r1-vs-o3-mini',
  'gemini-2-0-flash-vs-gpt-4o-mini',
  'claude-3-5-haiku-vs-gpt-4o-mini',
  'gpt-4o-vs-llama-3-3-70b'
] as const;

export function getModelById(id: string): AIModel | undefined {
  return MODELS.find((m) => m.id === id);
}
