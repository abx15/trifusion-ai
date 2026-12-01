import type { Metadata } from 'next';
import { MarketingDetailPage, pageData } from '../../components/marketing/marketing-site';
export const metadata: Metadata = { title: 'Pricing', alternates: { canonical: '/pricing' }, description: 'Explore TriFusion AI workspace options and find the right fit for your team.' };
export default function PricingPage() { return <MarketingDetailPage data={pageData.pricing} />; }
