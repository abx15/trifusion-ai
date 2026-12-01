import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'How Agent Intelligence Works', alternates: { canonical: '/technology' }, description: 'See how TriFusion AI coordinates specialist agents, tracks workflows and keeps people in control of important actions.' };
export default function TechnologyPage() { return <MarketingDetailPage data={pageData.technology} />; }
