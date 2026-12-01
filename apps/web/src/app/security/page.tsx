import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Security & Governance', description: 'Learn about tenant boundaries, role-based access and governance foundations in TriFusion AI.' };
export default function SecurityPage() { return <MarketingDetailPage data={pageData.security} />; }
