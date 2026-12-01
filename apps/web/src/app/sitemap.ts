import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://trifusion-ai-app.vercel.app';
  const routes = ['', '/platform', '/features', '/solutions', '/technology', '/security', '/pricing', '/about', '/contact', '/login', '/register'];
  return routes.map((route) => ({
    url: \`\${baseUrl.replace(/\\/$/, '')}\${route}\`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/platform' || route === '/features' ? 0.9 : 0.7,
  }));
}
