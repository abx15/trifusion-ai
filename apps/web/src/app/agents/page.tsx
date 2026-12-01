import type { Metadata } from 'next';
import { AgentsDirectory } from '../../components/marketing/agent-experience';

export const metadata: Metadata = {
  title: 'AI Agents | Your Specialist AI Workforce',
  description: 'Explore the TriFusion AI agent directory: orchestration, research, development, sales, marketing, customer support, analytics and more.',
  alternates: { canonical: '/agents' },
};

export default function AgentsPage() { return <AgentsDirectory />; }
