export interface GuideEntry {
  slug: string;
  title: string;
  description: string;
  summary: string;
  calcUrl: string;
  calcLabel: string;
  datePublished: string;
  dateModified: string;
  svgCaption: string;
  sections: { heading: string; body: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const GUIDES: GuideEntry[] = [
  {
    slug: 'llm-api-pricing-comparison',
    title: 'LLM API Pricing Comparison: Frontier vs. Fast vs. Open-Weights',
    description: 'Comprehensive FinOps breakdown of OpenAI GPT-4o, Anthropic Claude 3.7 Sonnet, Google Gemini 2.5 Pro & 2.0 Flash, and DeepSeek API pricing.',
    summary: 'Choosing an LLM API on list input price alone leads to 3x–5x budget overruns. This guide compares real-world blended token economics across frontier, fast, and open-weights models using verified provider rates, prompt-cache discounts, and worked production examples.',
    calcUrl: '/',
    calcLabel: 'Open LLM API & Token Cost Calculator →',
    datePublished: '2026-10-15',
    dateModified: '2026-12-13',
    svgCaption: 'Blended Monthly Cost Comparison (100K requests, 1,200 in / 300 out)',
    sections: [
      {
        heading: '1. Why Output Tokens Dominate Production Bills',
        body: [
          'Across every major AI lab, output tokens cost 3x to 8x more than input tokens because autoregressive decoding is memory-bandwidth bound rather than compute bound. In a coding assistant or report generator where output length equals or exceeds input length, output pricing dictates 70%+ of your monthly invoice.',
          'For example, Claude 3.7 Sonnet charges $3.00/1M input tokens and $15.00/1M output tokens. By contrast, Gemini 2.0 Flash charges $0.10/1M input and $0.40/1M output—a 37.5x spread on output.'
        ]
      },
      {
        heading: '2. Worked Numeric Example: 100K Support Conversations',
        body: [
          'Assume 100,000 monthly support turns averaging 1,200 input tokens (800-token system prompt + 400-token user history) and 300 output tokens (120M input, 30M output).',
          'At 50% prompt-cache hit rate: GPT-4o costs $525/mo, Claude 3.7 Sonnet costs $648/mo, DeepSeek-V3 costs $53.40/mo, and Gemini 2.0 Flash costs $19.50/mo.'
        ]
      },
      {
        heading: '3. Strategic Model Tiering',
        body: [
          'High-performing engineering teams rarely run a single model everywhere. Route intent classification, extraction, and standard FAQ turns to Gemini 2.0 Flash or GPT-4o mini, and escalate only complex multi-step reasoning to Claude 3.7 Sonnet, GPT-4o, or o3-mini.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Which LLM API is cheapest for high-volume text processing?',
        answer: 'Gemini 2.0 Flash ($0.10/$0.40 per 1M) and GPT-4o mini ($0.15/$0.60 per 1M) offer the lowest cost for production pipelines.'
      },
      {
        question: 'Does DeepSeek-V3 beat proprietary models on price?',
        answer: 'Yes. DeepSeek-V3 ($0.27/$1.10 per 1M) is roughly 9x–12x cheaper than GPT-4o and Claude 3.7 Sonnet.'
      }
    ]
  },
  {
    slug: 'prompt-caching-batch-api-savings',
    title: 'Prompt Caching & Batch API Savings: Cutting LLM Bills by 50%–90%',
    description: 'How to combine OpenAI, Anthropic, and Gemini prompt caching with 50%-off Batch APIs for massive FinOps savings.',
    summary: 'Prompt caching and asynchronous Batch APIs are the two highest-leverage cost levers in LLM FinOps. By reusing KV-cache prefixes for static system prompts and shifting non-urgent jobs to 24-hour batch queues, teams routinely cut token spend by 50% to 90%.',
    calcUrl: '/',
    calcLabel: 'Model Cache Hit Rates in the Token Calculator →',
    datePublished: '2026-10-18',
    dateModified: '2026-12-13',
    svgCaption: 'Effective Input Cost Reduction via Prompt Caching',
    sections: [
      {
        heading: '1. How Prompt Caching Works Under the Hood',
        body: [
          'When you send a 4,000-token system prompt plus tool definitions on every request, the model recomputes identical Key-Value (KV) attention tensors unless caching is enabled. Prompt caching stores those prefix tensors in fast memory and charges a fraction of the base input rate on subsequent hits.',
          'Anthropic discounts cached reads by 90% ($3.00 → $0.30/1M on Claude 3.7 Sonnet), while OpenAI discounts cached reads by 50% ($2.50 → $1.25/1M on GPT-4o).'
        ]
      },
      {
        heading: '2. Combining Caching with Batch APIs',
        body: [
          'For offline workloads—document indexing, nightly evaluations, synthetic data generation—OpenAI, Anthropic, and Google offer Batch APIs at a flat 50% discount with a 24-hour SLA. Designing prompts with static prefixes first and dynamic user data last maximizes both cache hits and batch discounts.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is the minimum token length for prompt caching?',
        answer: 'OpenAI automatically caches prefixes >= 1,024 tokens; Anthropic requires >= 1,024 to 2,048 tokens depending on the model.'
      }
    ]
  },
  {
    slug: 'self-hosted-gpu-vs-cloud-api-breakeven',
    title: 'Self-Hosted GPU vs. Cloud API Break-Even Analysis',
    description: 'Exact math for when renting dedicated H100/A100/L40S GPUs beats per-token Cloud API billing.',
    summary: 'Self-hosting open-weights LLMs on dedicated GPUs converts variable per-token costs into fixed monthly rent. This guide walks through the exact break-even equation, utilization traps, and vLLM throughput benchmarks.',
    calcUrl: '/calculators/gpu-vs-api-breakeven',
    calcLabel: 'Open GPU vs. API Break-Even Calculator →',
    datePublished: '2026-10-20',
    dateModified: '2026-12-13',
    svgCaption: 'Fixed GPU Rent vs. Variable API Spend Crossover',
    sections: [
      {
        heading: '1. The Utilization Trap',
        body: [
          'A single H100 80GB at $2.49/hr costs $1,817.70/month running 24/7. If your application only averages 10% utilization due to daytime traffic spikes and quiet nights, your effective cost per 1M tokens jumps 10x.',
          'Against a $2.50/1M blended API rate, you need at least 727M tokens/month just to break even on raw compute—before counting DevOps engineering time.'
        ]
      }
    ],
    faqs: [
      {
        question: 'When should a startup self-host an LLM?',
        answer: 'Only when steady monthly volume exceeds 500M–1B tokens or strict data-residency compliance prohibits external APIs.'
      }
    ]
  },
  {
    slug: 'local-llm-vram-requirements-explained',
    title: 'Local LLM VRAM Requirements Explained: Weights, Quantization & KV Cache',
    description: 'Complete memory-sizing guide for running 7B, 14B, 32B, 70B, and 405B LLMs locally.',
    summary: 'Fitting a local LLM into GPU VRAM requires budgeting for three components: quantized model weights, dynamic KV cache for active context, and CUDA runtime overhead. Here is the exact formula.',
    calcUrl: '/calculators/local-llm-vram',
    calcLabel: 'Open Local LLM VRAM Calculator →',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    svgCaption: 'VRAM Breakdown: Weights vs. KV Cache vs. Overhead',
    sections: [
      {
        heading: '1. Weight Precision & Bytes Per Parameter',
        body: [
          'FP16 requires 2.0 bytes per parameter (140 GB for a 70B model). Q8_0 cuts this to ~1.05 bytes/param, while Q4_K_M brings it down to ~0.58 bytes/param (~40.6 GB for 70B).'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can a single RTX 4090 (24GB) run a 32B model?',
        answer: 'Yes. In Q4_K_M (~18.6 GB weights), a 32B model fits on a 24GB RTX 4090 with room for an 8K–16K context window.'
      }
    ]
  },
  {
    slug: 'ai-saas-unit-economics-gross-margin',
    title: 'AI SaaS Unit Economics & Gross Margin Playbook',
    description: 'How to price AI SaaS seats, prevent power-user margin collapse, and maintain >= 75% gross margin.',
    summary: 'Flat-rate AI subscriptions face a unique FinOps hazard: the top 5% of power users can generate 20x average token volume, turning their seats negative-margin. Learn how to model AI COGS and protect >= 75% gross margins.',
    calcUrl: '/calculators/ai-saas-margin',
    calcLabel: 'Open AI SaaS Gross Margin Calculator →',
    datePublished: '2026-11-05',
    dateModified: '2026-12-13',
    svgCaption: 'AI SaaS Gross Margin Tiers: Healthy vs. Tight vs. Underwater',
    sections: [
      {
        heading: '1. Why Traditional SaaS Pricing Breaks for AI',
        body: [
          'Traditional SaaS enjoys 85%–90% gross margins because marginal database and bandwidth costs are near zero. In AI SaaS, every user query triggers real inference COGS.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is the target gross margin for B2B AI SaaS?',
        answer: 'Aim for >= 75% gross margin at the median user and >= 55% even at the 95th percentile power user.'
      }
    ]
  },
  {
    slug: 'rag-vs-long-context-cost-analysis',
    title: 'RAG vs. Long-Context Cost Analysis: Chunking vs. 100K+ Prompts',
    description: 'FinOps comparison of Retrieval-Augmented Generation (RAG) against stuffing 100K+ tokens into long-context models.',
    summary: 'With 1M-token context windows available, teams often ask whether RAG is still worth building. This guide compares vector retrieval costs against long-context token bills across query volumes.',
    calcUrl: '/',
    calcLabel: 'Compare RAG vs. Long-Context in Token Calculator →',
    datePublished: '2026-11-10',
    dateModified: '2026-12-13',
    svgCaption: 'Monthly Cost Scaling: RAG (6K tok) vs. Long-Context (100K tok)',
    sections: [
      {
        heading: '1. The 15x Input Token Multiplier',
        body: [
          'Stuffing 100,000 tokens per query instead of retrieving 4,000 tokens via RAG multiplies your input bill by 25x—unless your static corpus hits a 90% prompt-cache discount.'
        ]
      }
    ],
    faqs: [
      {
        question: 'When does long-context beat RAG?',
        answer: 'For low-volume, single-document deep analysis (< 5,000 queries/month) where engineering a vector pipeline costs more than the extra tokens.'
      }
    ]
  },
  {
    slug: 'ai-agent-multi-turn-token-explosion',
    title: 'AI Agent Multi-Turn Token Explosion: Why Loops Burn 10x Tokens',
    description: 'Understand quadratic context growth in autonomous coding and tool-use agents and how to cap spend.',
    summary: 'An agentic loop that takes 10 tool-calling steps does not cost 10x a single turn—it costs up to 55x because each step re-sends the growing conversation history. Learn how to cap agent spend.',
    calcUrl: '/',
    calcLabel: 'Test Coding Agent Preset in Token Calculator →',
    datePublished: '2026-11-15',
    dateModified: '2026-12-13',
    svgCaption: 'Quadratic Token Growth Across 10 Agent Turns',
    sections: [
      {
        heading: '1. Quadratic Context Accumulation',
        body: [
          'If each tool call adds 1,500 tokens to the transcript, turn 1 sends 2,000 tokens, turn 2 sends 3,500, and turn 10 sends 15,500—totaling 87,500 input tokens for a single user task.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How do I stop agent token explosion?',
        answer: 'Enable prompt caching, summarize older tool outputs, and enforce a strict max-turn budget per task.'
      }
    ]
  },
  {
    slug: 'llm-tokenization-billing-guide',
    title: 'LLM Tokenization & Billing Guide: Words, JSON & Multilingual Multipliers',
    description: 'How BPE tokenizers convert English prose, JSON schemas, source code, and non-English text into billable tokens.',
    summary: '1,000 words is not always 1,333 tokens. JSON punctuation, TypeScript code, and non-English scripts can inflate token counts by 1.5x to 3x. This guide explains how to budget tokenization accurately.',
    calcUrl: '/',
    calcLabel: 'Estimate Token Bills in the Calculator →',
    datePublished: '2026-11-20',
    dateModified: '2026-12-13',
    svgCaption: 'Token Multiplier by Content Type (English vs. JSON vs. CJK)',
    sections: [
      {
        heading: '1. Content-Type Token Multipliers',
        body: [
          'Standard English prose averages ~0.75 words per token (1,000 words ≈ 1,333 tokens). Dense JSON and minified code average 1.5x more tokens per character, while CJK and Indic scripts can require 2x–3x more tokens.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do whitespace and JSON keys count toward billing?',
        answer: 'Yes. Every key, quote, bracket, and newline in your JSON payload is tokenized and billed.'
      }
    ]
  },
  {
    slug: 'model-routing-cascade-cost-reduction',
    title: 'Model Routing & Cascade Architectures: 70% Cost Reduction Without Quality Loss',
    description: 'How to route simple queries to fast models and escalate complex tasks to frontier models.',
    summary: 'Model routing sends 70%–85% of routine traffic to ultra-low-cost models like Gemini 2.0 Flash or GPT-4o mini, reserving expensive frontier models for hard reasoning—cutting total API spend by 60%–80%.',
    calcUrl: '/calculators/ai-saas-margin',
    calcLabel: 'Model Routing Savings in SaaS Margin Calculator →',
    datePublished: '2026-11-25',
    dateModified: '2026-12-13',
    svgCaption: '80/20 Model Routing Cost Impact',
    sections: [
      {
        heading: '1. Designing a Two-Tier Router',
        body: [
          'Use a lightweight classifier or confidence threshold to handle FAQs, formatting, and simple lookups on a $0.10–$0.15/1M model, escalating only multi-step reasoning to frontier tiers.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does model routing add noticeable latency?',
        answer: 'A fast classifier adds < 50ms, which is negligible compared to 1–3 seconds of LLM generation.'
      }
    ]
  },
  {
    slug: 'ai-voice-video-image-budgeting-guide',
    title: 'AI Voice, Image & Video Budgeting Guide for Production Apps',
    description: 'Unit economics for STT/TTS voice agents, Realtime speech-to-speech, image generation, and AI video.',
    summary: 'Multimodal AI applications bill by audio minute, image frame, and video second rather than text tokens. This guide breaks down unit costs and caching strategies for production voice and media apps.',
    calcUrl: '/calculators/ai-media-cost',
    calcLabel: 'Open AI Voice, Image & Video Calculator →',
    datePublished: '2026-12-01',
    dateModified: '2026-12-13',
    svgCaption: 'Multimodal Cost Per Unit: Voice vs. Image vs. Video',
    sections: [
      {
        heading: '1. Cascaded Voice vs. Realtime Speech-to-Speech',
        body: [
          'A cascaded voice pipeline (Whisper/Deepgram STT + fast LLM + ElevenLabs/OpenAI TTS) costs $0.03–$0.07/minute, whereas native speech-to-speech Realtime APIs cost $0.15–$0.30/minute.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How can I cut AI voice agent costs in half?',
        answer: 'Pre-generate and cache static greetings/confirmations and use a cascaded STT+LLM+TTS pipeline for predictable turns.'
      }
    ]
  }
];
