import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://trifusion-ai-app.vercel.app';
  const routes = ['', '/agents', '/agents/orchestrator', '/agents/research-agent', '/agents/development-agent', '/agents/sales-agent', '/agents/marketing-agent', '/agents/customer-support-agent', '/agents/data-analyst-agent', '/agents/people-ops-agent', '/agents/security-and-compliance-agent', '/agent-monitoring', '/platform', '/features', '/solutions', '/technology', '/security', '/pricing', '/about', '/contact'];
  return routes.map((route) => ({
    url: `${baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/platform' || route === '/features' ? 0.9 : 0.7,
  }));
}
