import type { Metadata } from 'next';
import { AgentDetailPage } from '../../../components/marketing/agent-detail';

const agentSlugs = [
  'orchestrator',
  'research-agent',
  'development-agent',
  'sales-agent',
  'marketing-agent',
  'customer-support-agent',
  'data-analyst-agent',
  'people-ops-agent',
  'security-and-compliance-agent',
];

export function generateStaticParams() {
  return agentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const name = slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
  return {
    title: name + ' Agent | TriFusion AI',
    description: 'Explore the ' + name + ': its responsibilities, workflow, capabilities, inputs, outputs, business use-cases and human approval boundaries.',
    alternates: { canonical: '/agents/' + slug },
  };
}

export default async function AgentDetailRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <AgentDetailPage slug={slug} />;
}
