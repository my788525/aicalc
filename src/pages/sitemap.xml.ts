import type { APIRoute } from 'astro';
import modelsData from '../data/models.json';
import pseo from '../data/pseo.json';

export const GET: APIRoute = () => {
  const base = 'https://aicalc.xyz';
  const lastmod = modelsData.lastUpdated;
  const staticPaths = [
    '/',
    '/llm-cost-calculator',
    '/vram-calculator',
    '/gpu-breakeven-calculator',
    '/multimodal-cost-calculator',
    '/models',
    '/guides',
    '/guides/llm-api-pricing-comparison-2026',
    '/guides/prompt-caching-batch-api-savings',
    '/guides/self-hosted-gpu-vs-cloud-api-breakeven',
    '/blog/llm-prompt-caching-cost-savings',
    '/blog/how-to-calculate-vram-for-llm',
    '/blog/self-hosting-llm-vs-api-cost',
    '/blog/ai-voice-agent-cost-per-minute',
    '/blog/cheapest-llm-api-pricing-comparison',
    '/methodology',
    '/about',
    '/privacy'
  ];

  const models = [...modelsData.models].sort((a, b) => a.id.localeCompare(b.id));
  const comparePaths: string[] = [];
  for (let i = 0; i < models.length; i++) {
    for (let j = i + 1; j < models.length; j++) {
      comparePaths.push(`/compare/${models[i].id}-vs-${models[j].id}`);
    }
  }

  const pseoPaths = [
    ...pseo.canIRun.map((p) => `/can-i-run/${p.slug}`),
    ...pseo.pricing.map((p) => `/pricing/${p.slug}`),
    ...pseo.useCases.map((p) => `/use-cases/${p.slug}`)
  ];

  const urls = [...staticPaths, ...comparePaths, ...pseoPaths]
    .map(
      (p) => `  <url>\n    <loc>${base}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
