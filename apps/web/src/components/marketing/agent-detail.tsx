import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Activity, ArrowRight, ArrowUpRight, BarChart3, BrainCircuit, Briefcase,
  Check, Code2, Compass, Headphones, LockKeyhole, Megaphone, Network,
  Search, ShieldCheck, Sparkles, Users, Workflow
} from 'lucide-react';

const detail = {
  orchestrator: {
    name: 'Orchestrator', group: 'CORE COORDINATION', status: 'Workspace foundation',
    tagline: 'The coordinator that turns a big goal into a clear plan.',
    overview: 'The Orchestrator is the coordination layer for multi-agent work. It understands the requested outcome, identifies workstreams, assigns specialist responsibilities and brings results together for a human-readable handoff.',
    value: 'Less manual coordination, fewer dropped handoffs and a clearer view of how complex work moves from request to result.',
    icon: Network,
    audience: ['Founders and business owners', 'Operations and project leaders', 'Teams coordinating work across departments'],
    inputs: ['A goal or task in plain language', 'Relevant workspace, project or client context', 'Constraints, deadlines and success criteria'],
    outputs: ['A structured execution plan', 'Delegated tasks and dependencies', 'Progress summaries and escalation requests'],
    capabilities: ['Goal interpretation and task decomposition', 'Specialist routing and workload coordination', 'Dependency and handoff tracking', 'Result synthesis and escalation summaries'],
    steps: ['Understand the goal and clarify missing context', 'Break the goal into smaller, verifiable tasks', 'Route each task to the appropriate specialist', 'Track progress, resolve dependencies and request review', 'Combine approved outputs into one result'],
    examples: ['Prepare a product launch plan across research, marketing and delivery', 'Coordinate a client onboarding workflow across sales and operations', 'Create a weekly business review from project and team updates'],
    guardrail: 'The Orchestrator coordinates work; permissions, approvals and external actions remain governed by workspace policy.'
  },
  'research-agent': {
    name: 'Research Agent', group: 'RESEARCH & KNOWLEDGE', status: 'Planned agent',
    tagline: 'Turn scattered information into decision-ready knowledge.',
    overview: 'The Research Agent helps teams investigate a question, organise source material, compare options and produce a concise brief. It reduces the time between asking a question and understanding the evidence.',
    value: 'Spend less time collecting tabs and documents, and more time evaluating findings and deciding what to do.',
    icon: Search, audience: ['Founders and strategy teams', 'Product managers and analysts', 'Sales and marketing teams'],
    inputs: ['A research question or business decision', 'Target market, competitor or topic scope', 'Documents, links or workspace notes where available'],
    outputs: ['Structured research briefs', 'Source and evidence summaries', 'Comparison tables and open questions'],
    capabilities: ['Market and competitor research', 'Document and knowledge extraction', 'Source comparison and evidence grouping', 'Research summaries with gaps and caveats'],
    steps: ['Clarify the research question and scope', 'Collect relevant information and source material', 'Group findings by theme and compare evidence', 'Highlight uncertainty, gaps and useful signals', 'Prepare a brief with suggested next questions'],
    examples: ['Compare competitors before launching a new service', 'Summarise a long proposal or product requirements pack', 'Research customer segments and emerging market themes'],
    guardrail: 'Research outputs should be reviewed against original sources before being used for legal, financial or other high-impact decisions.'
  },
  'development-agent': {
    name: 'Development Agent', group: 'ENGINEERING', status: 'Planned agent',
    tagline: 'Move from product idea to implementation-ready engineering work.',
    overview: 'The Development Agent supports engineering teams with requirement breakdowns, implementation approaches, code assistance, review checklists and test planning. It helps developers move faster while keeping technical decisions reviewable.',
    value: 'Reduce repetitive engineering preparation and make requirements, code changes and quality checks easier to reason about.',
    icon: Code2, audience: ['Software developers and engineering leads', 'Product teams working with engineering', 'Small teams without dedicated QA support'],
    inputs: ['Feature requirements, bug reports or acceptance criteria', 'Relevant code, technical notes or repository context when connected', 'Runtime constraints, framework and quality expectations'],
    outputs: ['Technical implementation plans', 'Code suggestions and review notes', 'Test cases, QA checklists and bug summaries'],
    capabilities: ['Requirement and task decomposition', 'Code explanation and implementation assistance', 'Pull request review preparation', 'Test planning and bug triage'],
    steps: ['Understand requirements and expected behaviour', 'Identify affected components and dependencies', 'Propose a safe implementation approach', 'Prepare code or review suggestions', 'Create test coverage and hand off for developer review'],
    examples: ['Break a new dashboard feature into engineering tasks', 'Explain a failing API flow and prepare a debugging checklist', 'Review a change for edge cases and missing tests'],
    guardrail: 'Code suggestions are not a substitute for developer review, automated tests, security checks or deployment approval.'
  },
  'sales-agent': {
    name: 'Sales Agent', group: 'REVENUE', status: 'Planned agent',
    tagline: 'Keep prospect research and follow-up work moving.',
    overview: 'The Sales Agent assists revenue teams with account preparation, lead qualification signals, follow-up drafts and pipeline summaries. It makes sales preparation more consistent without replacing the relationship a salesperson builds.',
    value: 'Give salespeople more time for conversations by reducing repetitive research, note organisation and follow-up preparation.',
    icon: Briefcase, audience: ['Sales executives and account managers', 'Founders handling sales', 'Revenue operations teams'],
    inputs: ['Target customer profile and sales context', 'Lead or account details available to the workspace', 'Call notes, opportunity stage and next-step goals'],
    outputs: ['Prospect research briefs', 'Personalised outreach drafts', 'Follow-up reminders and deal summaries'],
    capabilities: ['Lead and account research', 'Qualification and fit summaries', 'Email and call follow-up drafting', 'Pipeline updates and next-step suggestions'],
    steps: ['Review account context and ideal customer criteria', 'Identify relevant prospect signals', 'Prepare a tailored outreach or follow-up draft', 'Suggest next steps and timing', 'Wait for salesperson review before sending'],
    examples: ['Prepare a prospect brief before a discovery call', 'Draft a follow-up based on meeting notes', 'Summarise stalled opportunities for a weekly pipeline review'],
    guardrail: 'External messages, CRM changes and customer commitments should require the appropriate user permission and approval.'
  },
  'marketing-agent': {
    name: 'Marketing Agent', group: 'GROWTH', status: 'Planned agent',
    tagline: 'Turn campaign goals into coherent content and channel plans.',
    overview: 'The Marketing Agent helps teams translate campaign objectives into audience angles, content calendars, channel-specific drafts and performance summaries. It connects campaign preparation to business goals.',
    value: 'Move from blank-page planning to a reviewable campaign draft faster, with a consistent message across channels.',
    icon: Megaphone, audience: ['Marketing managers and content teams', 'Small businesses and founders', 'Agencies managing multiple brands'],
    inputs: ['Campaign objective and target audience', 'Brand voice, offers and product information', 'Channel preferences and past performance context'],
    outputs: ['Campaign briefs and content calendars', 'Social, email and landing-page drafts', 'Performance summaries and experiment ideas'],
    capabilities: ['Campaign and content planning', 'Channel-specific content drafting', 'Brand voice and message consistency checks', 'Performance interpretation and optimisation ideas'],
    steps: ['Understand campaign goal and audience', 'Develop a message angle and channel plan', 'Create content drafts for each channel', 'Prepare a review checklist and publishing schedule', 'Summarise results and suggest experiments'],
    examples: ['Create a month-long content calendar for a product launch', 'Repurpose a webinar into social and email content', 'Review campaign performance and propose next experiments'],
    guardrail: 'Publishing, paid campaign changes and customer-facing claims should be reviewed and approved by an authorised person.'
  },
  'customer-support-agent': {
    name: 'Customer Support Agent', group: 'CUSTOMER EXPERIENCE', status: 'Planned agent',
    tagline: 'Help every support request reach the right answer faster.',
    overview: 'The Customer Support Agent helps classify incoming requests, retrieve relevant knowledge, prepare response drafts and organise escalations. It gives support teams a consistent starting point while leaving complex or sensitive cases with people.',
    value: 'Reduce repetitive triage and response preparation, improve consistency and make unresolved customer issues easier to spot.',
    icon: Headphones, audience: ['Customer support and success teams', 'SaaS and service businesses', 'Operations managers overseeing service quality'],
    inputs: ['Customer question, ticket or conversation', 'Approved help articles and product documentation', 'Customer and case context permitted by policy'],
    outputs: ['Ticket categories and priority suggestions', 'Knowledge-backed response drafts', 'Escalation summaries and unresolved questions'],
    capabilities: ['Ticket classification and routing suggestions', 'Knowledge-base search and answer drafting', 'Conversation summarisation', 'Escalation and sentiment signals'],
    steps: ['Understand the customer request and context', 'Identify topic, urgency and relevant knowledge', 'Prepare a grounded response draft', 'Escalate ambiguity or sensitive cases', 'Record the outcome for team visibility'],
    examples: ['Summarise a long support conversation for handover', 'Draft a response using approved product documentation', 'Identify recurring issues across a set of tickets'],
    guardrail: 'The agent should not invent policy or promise refunds, account changes or other outcomes without authorised review.'
  },
  'data-analyst-agent': {
    name: 'Data Analyst Agent', group: 'BUSINESS INTELLIGENCE', status: 'Planned agent',
    tagline: 'Make business data easier to understand and act on.',
    overview: 'The Data Analyst Agent turns connected operational data into understandable trends, KPI summaries, anomalies and questions worth investigating. It helps non-specialists get oriented while keeping the underlying numbers visible.',
    value: 'Spend less time assembling status reports and more time understanding what changed, why it matters and what to investigate next.',
    icon: BarChart3, audience: ['Business heads and team managers', 'Founders and operations leaders', 'Analysts preparing recurring reports'],
    inputs: ['Approved datasets, reports or workspace metrics', 'Business questions and KPI definitions', 'Time period, segments and comparison baselines'],
    outputs: ['KPI summaries and trend explanations', 'Anomaly and risk signals for review', 'Charts, management briefs and follow-up questions'],
    capabilities: ['Metric and trend summarisation', 'Segment and period comparisons', 'Outlier and anomaly surfacing', 'Narrative reporting and decision prompts'],
    steps: ['Clarify the business question and metric definitions', 'Retrieve and validate the relevant data', 'Compare trends, segments and historical baselines', 'Explain notable changes and data limitations', 'Prepare a report with recommended investigations'],
    examples: ['Generate a weekly project health summary', 'Compare sales performance across regions or periods', 'Identify workload changes and unusual operational patterns'],
    guardrail: 'Insights depend on data quality and metric definitions; validate source data before making material business decisions.'
  },
  'people-ops-agent': {
    name: 'People Ops Agent', group: 'PEOPLE & CULTURE', status: 'Planned agent',
    tagline: 'Make the everyday employee experience more organised.',
    overview: 'The People Ops Agent assists with onboarding coordination, policy discovery, process checklists and team workload summaries. It helps HR and managers make routine people operations easier to navigate.',
    value: 'Reduce administrative chasing and give employees and managers a clearer view of processes, ownership and next steps.',
    icon: Users, audience: ['HR and people operations teams', 'Team leads and department managers', 'Growing businesses formalising internal processes'],
    inputs: ['Approved HR policies and process documentation', 'Role, department and onboarding checklist details', 'Team workload and task information permitted by policy'],
    outputs: ['Onboarding plans and checklists', 'Policy summaries and process guidance', 'Team capacity and workload summaries'],
    capabilities: ['New-joiner onboarding coordination', 'Policy and process lookup', 'Training and checklist reminders', 'Workload and capacity summaries'],
    steps: ['Identify the employee journey or HR request', 'Find the relevant policy and process steps', 'Prepare a checklist with owners and due dates', 'Surface missing items and pending handoffs', 'Summarise completion for the responsible HR partner'],
    examples: ['Prepare a first-week onboarding plan for a new hire', 'Explain the steps in an approved leave or expense policy', 'Summarise team capacity before planning a new project'],
    guardrail: 'Sensitive employee decisions, personal records and employment outcomes must remain under authorised human review and applicable policy.'
  },
  'security-and-compliance-agent': {
    name: 'Security & Compliance Agent', group: 'TRUST & GOVERNANCE', status: 'Planned agent',
    tagline: 'Surface governance signals before they become blind spots.',
    overview: 'The Security & Compliance Agent helps teams review access patterns, summarise audit activity, find policy gaps and prepare issues for investigation. It is a visibility and assistance layer, not an autonomous security authority.',
    value: 'Make governance work more understandable and repeatable, with clearer signals and documented follow-up for responsible people.',
    icon: ShieldCheck, audience: ['Workspace owners and administrators', 'IT and security operations', 'Compliance and governance teams'],
    inputs: ['Workspace role and access configuration', 'Approved audit events and policy documents', 'Security review scope and compliance checklist'],
    outputs: ['Access review summaries', 'Policy and audit findings for investigation', 'Risk and exception reports'],
    capabilities: ['Role and permission review assistance', 'Audit trail summarisation', 'Policy checklist preparation', 'Potential risk and exception flagging'],
    steps: ['Define the review scope and relevant policy', 'Inspect authorised access and activity information', 'Compare observations against expected controls', 'Flag gaps with evidence and context', 'Prepare remediation suggestions for an authorised owner'],
    examples: ['Prepare a quarterly workspace access review', 'Summarise unusual permission changes for investigation', 'Create a compliance evidence checklist for an internal review'],
    guardrail: 'Findings are signals for qualified review, not proof of a breach or a compliance certification.'
  }
};

const iconMap: Record<string, typeof Network> = {
  orchestrator: Network, 'research-agent': Search, 'development-agent': Code2,
  'sales-agent': Briefcase, 'marketing-agent': Megaphone,
  'customer-support-agent': Headphones, 'data-analyst-agent': BarChart3,
  'people-ops-agent': Users, 'security-and-compliance-agent': ShieldCheck
};

export function AgentDetailPage({ slug }: { slug: string }) {
  const agent = detail[slug as keyof typeof detail];
  if (!agent) notFound();
  const Icon = iconMap[slug] || Sparkles;
  const planned = agent.status !== 'Workspace foundation';
  return <main className="agent-marketing">
    <section className="agent-detail-hero"><div className="agent-detail-glow"/><div className="agent-wrap agent-detail-hero-grid">
      <div><div className="agent-detail-breadcrumb"><Link href="/agents">All agents</Link><span>/</span>{agent.name}</div><span className="agent-eyebrow"><i/>{agent.group} SPECIALIST</span><h1>{agent.name}<br/><span>{agent.tagline}</span></h1><p>{agent.overview}</p><div className="agent-detail-actions"><Link href="/register" className="agent-btn-primary">Build your workspace <ArrowUpRight size={16}/></Link><span className={planned?'status-roadmap':'status-core'}>{agent.status}</span></div><div className="agent-detail-tags"><span>WHO IT HELPS</span>{agent.audience.map(x=><i key={x}>{x}</i>)}</div></div>
      <div className="agent-detail-visual"><div className="detail-orbit detail-orbit-one"/><div className="detail-orbit detail-orbit-two"/><div className="detail-connector detail-connector-a"/><div className="detail-connector detail-connector-b"/><div className="detail-agent-core"><img src="https://media.giphy.com/media/3ohs7Tvo3mjgSvwWic/giphy.gif" alt="Abstract animated AI agent visual"/><Icon size={29}/><b>{agent.name}</b><small>{agent.group}</small></div><div className="detail-float detail-float-top"><BrainCircuit size={16}/><span>Understand context</span></div><div className="detail-float detail-float-right"><Workflow size={16}/><span>Plan & execute</span></div><div className="detail-float detail-float-bottom"><ShieldCheck size={16}/><span>Human review</span></div></div>
    </div></section>
    <section className="agent-section agent-light"><div className="agent-wrap agent-detail-overview"><div className="agent-section-head"><span className="agent-eyebrow"><i/>WHY THIS AGENT MATTERS</span><h2>Make this part of work<br/><span>easier to move.</span></h2><p>{agent.value}</p></div><div className="agent-detail-capabilities"><h3>What this agent is designed to do</h3>{agent.capabilities.map((x,i)=><div key={x}><b>0{i+1}</b><span>{x}</span><Check size={16}/></div>)}</div></div></section>
    <section className="agent-section agent-dark"><div className="agent-wrap"><div className="agent-section-head"><span className="agent-eyebrow"><i/>HOW IT WORKS</span><h2 style={{color:'#fff'}}>From input to <span>useful output.</span></h2><p style={{color:'#aeb3c6'}}>A transparent workflow with clear stages and a person responsible for the final decision.</p></div><div className="agent-detail-workflow">{agent.steps.map((x,i)=><article key={x}><b>STEP 0{i+1}</b><span>{i===0?<Compass/>:i===1?<Search/>:i===2?<Workflow/>:i===3?<Activity/>:<Check/>}</span><p>{x}</p>{i!==agent.steps.length-1&&<i><ArrowRight size={16}/></i>}</article>)}</div></div></section>
    <section className="agent-section agent-light"><div className="agent-wrap agent-detail-io-grid"><div><span className="agent-eyebrow"><i/>WHAT IT NEEDS</span><h2>Useful context<br/><span>in.</span></h2><ul>{agent.inputs.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul></div><div><span className="agent-eyebrow"><i/>WHAT YOU GET</span><h2>Clear outcomes<br/><span>out.</span></h2><ul>{agent.outputs.map(x=><li key={x}><ArrowUpRight size={15}/>{x}</li>)}</ul></div></div></section>
    <section className="agent-section agent-usecases"><div className="agent-wrap"><div className="agent-section-head"><span className="agent-eyebrow"><i/>PUT IT TO WORK</span><h2>Practical ways to use<br/><span>{agent.name}.</span></h2><p>Examples of work this specialist can support when the relevant workspace context and integrations are available.</p></div><div className="agent-detail-examples">{agent.examples.map((x,i)=><article key={x}><span>0{i+1}</span><p>{x}</p><ArrowUpRight size={16}/></article>)}</div></div></section>
    <section className="agent-section agent-light"><div className="agent-wrap agent-detail-guard"><div><span className="agent-eyebrow"><i/>BUILT FOR RESPONSIBLE USE</span><h2>Helpful automation.<br/><span>Human accountability.</span></h2><p>{agent.guardrail}</p></div><div className="agent-detail-guard-card"><ShieldCheck size={28}/><b>{planned?'Planned specialist capability':'Core workspace foundation'}</b><p>{planned?'This page describes the planned role and intended capabilities. It is not a claim that this agent is currently deployed or running.':'This describes the current workspace foundation and intended coordination role. Specific autonomous actions depend on connected services and permissions.'}</p><Link href="/agent-monitoring" className="agent-text-link">Understand monitoring & approvals <ArrowRight size={15}/></Link></div></div></section>
    <section className="agent-final-cta"><div className="agent-wrap"><span className="agent-eyebrow"><i/>EXPLORE THE REST OF THE TEAM</span><h2>One specialist is useful.<br/><span>A coordinated team is powerful.</span></h2><p>See how this agent fits into the wider TriFusion AI workforce.</p><div><Link href="/agents" className="agent-btn-primary">Explore all agents <ArrowRight size={16}/></Link><Link href="/agent-monitoring" className="agent-btn-quiet">View monitoring <ArrowUpRight size={16}/></Link></div></div></section>
  </main>;
}
