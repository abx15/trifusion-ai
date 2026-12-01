import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'About', alternates: { canonical: '/about' }, description: 'Learn about the TriFusion AI vision for connected workspaces and useful business intelligence.' };
export default function AboutPage() { return <MarketingDetailPage data={pageData.about} />; }
