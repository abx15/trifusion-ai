import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Technology', alternates: { canonical: '/technology' }, description: 'Explore the Next.js, NestJS, PostgreSQL and AI service architecture behind TriFusion AI.' };
export default function TechnologyPage() { return <MarketingDetailPage data={pageData.technology} />; }
