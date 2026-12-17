import type { APIRoute } from 'astro';
import { FLAGSHIP_COMPARE_SLUGS, SITE_LAST_UPDATED } from '../data/models';

export const GET: APIRoute = () => {
  const base = 'https://aicalc.xyz';

  const updatedCorePages = [
    '/',
    '/calculators/local-llm-vram',
    '/calculators/gpu-vs-api-breakeven',
    '/calculators/ai-saas-margin',
    '/calculators/ai-media-cost',
    '/models',
    '/about',
    '/methodology',
    '/editorial-policy'
  ].map((path) => ({ path, lastmod: SITE_LAST_UPDATED }));

  const guidePages = [
    '/guides',
    '/guides/llm-api-pricing-comparison',
    '/guides/prompt-caching-batch-api-savings',
    '/guides/self-hosted-gpu-vs-cloud-api-breakeven',
    '/guides/local-llm-vram-requirements-explained',
    '/guides/ai-saas-unit-economics-gross-margin',
    '/guides/rag-vs-long-context-cost-analysis',
    '/guides/ai-agent-multi-turn-token-explosion',
    '/guides/llm-tokenization-billing-guide',
    '/guides/model-routing-cascade-cost-reduction',
    '/guides/ai-voice-video-image-budgeting-guide'
  ].map((path) => ({ path, lastmod: '2026-12-13' }));

  const comparePages = FLAGSHIP_COMPARE_SLUGS.map((slug) => ({
    path: `/compare/${slug}`,
    lastmod: '2026-12-13'
  }));

  const urls = [...updatedCorePages, ...guidePages, ...comparePages]
    .map(
      ({ path, lastmod }) =>
        `  <url>\n    <loc>${base}${path === '/' ? '/' : path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
