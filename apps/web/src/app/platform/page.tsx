import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Platform', alternates: { canonical: '/platform' }, description: 'Discover the TriFusion AI platform: connected workspaces, AI assistance, project operations and governance.' };
export default function PlatformPage() { return <MarketingDetailPage data={pageData.platform} />; }
