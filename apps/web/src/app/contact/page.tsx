import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Contact', alternates: { canonical: '/contact' }, description: 'Talk with the TriFusion AI team about your workspace, workflows and product questions.' };
export default function ContactPage() { return <MarketingDetailPage data={pageData.contact} />; }
