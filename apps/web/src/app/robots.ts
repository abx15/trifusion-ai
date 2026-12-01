import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://trifusion-ai-app.vercel.app';
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/dashboard/', '/api/', '/login', '/register', '/reset-password', '/forgot-password'] },
    ],
    sitemap: `${baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
