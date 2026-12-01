import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Features', alternates: { canonical: '/features' }, description: 'Explore TriFusion AI features for AI assistance, project management, client collaboration and business insights.' };
export default function FeaturesPage() { return <MarketingDetailPage data={pageData.features} />; }
