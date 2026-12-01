import type { Metadata } from 'next';
import { AgentMonitoringPage } from '../../components/marketing/agent-experience';

export const metadata: Metadata = {
  title: 'Agent Monitoring | Workflow Runs & Activity',
  description: 'Understand AI agent monitoring with workflow run visibility, agent activity, approval checkpoints, exceptions and operational insights.',
  alternates: { canonical: '/agent-monitoring' },
};

export default function AgentMonitoringRoute() { return <AgentMonitoringPage />; }
