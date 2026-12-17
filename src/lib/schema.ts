export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function authorPersonSchema() {
  return {
    '@type': 'Person',
    name: 'Marcus Vance, M.S.',
    jobTitle: 'Principal AI FinOps Architect',
    url: 'https://aicalc.xyz/about#marcus-vance',
    knowsAbout: [
      'LLM API Unit Economics',
      'GPU Cluster Sizing & VRAM Optimization',
      'Prompt Caching & Model Routing',
      'Cloud Inference Cost Modeling'
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'AICalc.xyz',
      url: 'https://aicalc.xyz'
    }
  };
}

export function reviewerPersonSchema() {
  return {
    '@type': 'Person',
    name: 'Elena Rostova, Ph.D.',
    jobTitle: 'Staff ML Systems & Quantization Reviewer',
    url: 'https://aicalc.xyz/about#elena-rostova',
    knowsAbout: [
      'Transformer KV Cache Sizing',
      'FP8 & INT4 Model Quantization',
      'vLLM Continuous Batching Throughput'
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'AICalc.xyz',
      url: 'https://aicalc.xyz'
    }
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AICalc.xyz',
    url: 'https://aicalc.xyz',
    email: 'hello@aicalc.xyz',
    publishingPrinciples: 'https://aicalc.xyz/editorial-policy',
    founder: authorPersonSchema(),
    description:
      'Independent AI FinOps, LLM API pricing, VRAM hardware, and GPU break-even calculator suite.'
  };
}

export function webAppSchema(opts: {
  name: string;
  url: string;
  description: string;
  dateModified?: string;
  citations?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: opts.name,
    url: opts.url,
    description: opts.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    author: authorPersonSchema(),
    reviewedBy: reviewerPersonSchema(),
    ...(opts.citations && opts.citations.length > 0 ? { citation: opts.citations } : {}),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    }
  };
}

export function faqSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: authorPersonSchema(),
    reviewedBy: reviewerPersonSchema(),
    publisher: {
      '@type': 'Organization',
      name: 'AICalc.xyz',
      url: 'https://aicalc.xyz'
    }
  };
}
