import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Solutions', alternates: { canonical: '/solutions' }, description: 'Explore workspace solutions for growing businesses, agencies, IT teams and independent professionals.' };
export default function SolutionsPage() { return <MarketingDetailPage data={pageData.solutions} />; }
