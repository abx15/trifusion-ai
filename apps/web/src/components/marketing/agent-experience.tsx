import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight, ArrowUpRight, Activity, Bot, BrainCircuit, Briefcase,
  BarChart3, Check, Code2, Compass, Headphones, LockKeyhole,
  Megaphone, Network, Play, Radio, Search, ShieldCheck, Sparkles, Workflow, Users
} from 'lucide-react';

const agents = [
  { name: 'Orchestrator', group: 'CORE', status: 'Workspace foundation', icon: Network, desc: 'Understands a goal, breaks it into steps, delegates work to specialist agents and brings the result together.', does: ['Plans multi-step tasks', 'Routes work to the right specialist', 'Tracks progress and escalations'], forWho: 'Founders, team leads, operations' },
  { name: 'Research Agent', group: 'RESEARCH', status: 'Planned agent', icon: Search, desc: 'Collects information, compares sources, extracts key findings and prepares a decision-ready brief.', does: ['Market and competitor research', 'Document and web research', 'Evidence-backed summaries'], forWho: 'Strategy, product, sales' },
  { name: 'Development Agent', group: 'ENGINEERING', status: 'Planned agent', icon: Code2, desc: 'Helps turn product requirements into implementation plans, code suggestions, reviews and test checklists.', does: ['Feature breakdowns', 'Code assistance and review', 'Bug triage and test plans'], forWho: 'Developers, product teams' },
  { name: 'Sales Agent', group: 'REVENUE', status: 'Planned agent', icon: Briefcase, desc: 'Supports the sales pipeline by researching prospects, preparing follow-ups and summarising deal activity.', does: ['Lead research and qualification', 'Follow-up drafts and reminders', 'Pipeline summaries'], forWho: 'Sales teams, founders' },
  { name: 'Marketing Agent', group: 'GROWTH', status: 'Planned agent', icon: Megaphone, desc: 'Turns campaign goals into content ideas, channel plans, drafts and performance summaries.', does: ['Campaign and content planning', 'Social and email drafts', 'Performance insights'], forWho: 'Marketing teams, creators' },
  { name: 'Customer Support Agent', group: 'CUSTOMER', status: 'Planned agent', icon: Headphones, desc: 'Helps support teams classify requests, find relevant answers and prepare consistent responses.', does: ['Ticket classification', 'Knowledge-based response drafts', 'Escalation summaries'], forWho: 'Support and success teams' },
  { name: 'Data Analyst Agent', group: 'INTELLIGENCE', status: 'Planned agent', icon: BarChart3, desc: 'Turns operational data into clear trends, explanations and questions worth investigating.', does: ['KPI and trend summaries', 'Anomaly and risk signals', 'Decision-ready reports'], forWho: 'Managers, analysts, founders' },
  { name: 'People Ops Agent', group: 'PEOPLE', status: 'Planned agent', icon: Users, desc: 'Assists with people operations, onboarding checklists, policy discovery and team pulse summaries.', does: ['Onboarding coordination', 'Policy and process lookup', 'Team workload summaries'], forWho: 'HR and team managers' },
  { name: 'Security & Compliance Agent', group: 'TRUST', status: 'Planned agent', icon: ShieldCheck, desc: 'Surfaces access and policy signals, prepares audit summaries and flags items for human review.', does: ['Permission review assistance', 'Audit and policy summaries', 'Risk escalation'], forWho: 'Owners, admins, security teams' },
];

const events = [
  { time: '09:42:18', name: 'Orchestrator', action: 'Split “Prepare launch plan” into 4 workstreams', state: 'Planning', tone: 'purple' },
  { time: '09:42:21', name: 'Research Agent', action: 'Collecting competitor and market signals', state: 'Queued demo', tone: 'cyan' },
  { time: '09:42:24', name: 'Marketing Agent', action: 'Drafting campaign outline from brief', state: 'Queued demo', tone: 'pink' },
  { time: '09:42:27', name: 'Human review', action: 'Approval required before any external action', state: 'Review gate', tone: 'amber' },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="agent-eyebrow"><i />{children}</span>;
}

function AgentNetwork() {
  return <div className="agent-network" aria-label="Illustration of specialist AI agents connected to an orchestrator">
    <div className="network-grid" />
    <div className="network-orbit orbit-a" /><div className="network-orbit orbit-b" />
    <svg className="network-lines" viewBox="0 0 620 480" aria-hidden="true">
      <path d="M310 235 C210 170 180 100 110 90 M310 235 C420 160 455 105 520 100 M310 235 C190 270 150 355 95 380 M310 235 C430 290 470 355 535 380" />
      <path d="M110 90 L520 100 M95 380 L535 380" className="network-dash" />
      <circle cx="310" cy="235" r="5"/><circle cx="110" cy="90" r="4"/><circle cx="520" cy="100" r="4"/><circle cx="95" cy="380" r="4"/><circle cx="535" cy="380" r="4"/>
    </svg>
    <div className="network-core"><span><img className="agent-gif" src="https://media.giphy.com/media/3ohs7Tvo3mjgSvwWic/giphy.gif" alt="Abstract animated AI intelligence visual" /></span><b>TRIFUSION</b><small>ORCHESTRATOR</small><em>Goal → plan → delegate</em></div>
    <div className="network-node node-research"><Search/><b>Research</b><small>Find signals</small></div>
    <div className="network-node node-build"><Code2/><b>Build</b><small>Create & review</small></div>
    <div className="network-node node-growth"><Megaphone/><b>Growth</b><small>Reach customers</small></div>
    <div className="network-node node-insight"><BarChart3/><b>Insights</b><small>Explain data</small></div>
    <span className="network-caption">ONE GOAL · SPECIALIST AGENTS · ONE OUTCOME</span>
  </div>;
}

function MonitorPreview() {
  return <div className="monitor-shell">
    <div className="monitor-top"><div><span className="monitor-live-dot"/> AGENT OPERATIONS</div><span className="monitor-demo">ILLUSTRATIVE DEMO</span></div>
    <div className="monitor-kpis">
      <div><small>Workflow runs</small><b>08</b><em>Sample activity</em></div>
      <div><small>Agents in flow</small><b>04</b><em>Demo workspace</em></div>
      <div><small>Needs approval</small><b>01</b><em>Human review gate</em></div>
      <div><small>Completed steps</small><b>12</b><em>Illustrative only</em></div>
    </div>
    <div className="monitor-content">
      <div className="monitor-chart"><div className="monitor-heading"><b>Workflow execution</b><span>Last 60 minutes</span></div>
        <div className="flow-track"><div className="flow-step done"><span><Check/></span><b>Brief received</b><small>Input understood</small></div><i/><div className="flow-step done"><span><BrainCircuit/></span><b>Plan created</b><small>4 tasks assigned</small></div><i/><div className="flow-step active"><span><Bot/></span><b>Agents working</b><small>Specialist tasks</small></div><i/><div className="flow-step waiting"><span><LockKeyhole/></span><b>Approval</b><small>Human in control</small></div></div>
        <div className="monitor-bars"><span style={{height:'38%'}}/><span style={{height:'62%'}}/><span style={{height:'49%'}}/><span style={{height:'76%'}}/><span style={{height:'55%'}}/><span style={{height:'91%'}}/><span style={{height:'68%'}}/><span style={{height:'84%'}}/><span style={{height:'60%'}}/><span style={{height:'95%'}}/><span style={{height:'72%'}}/><span style={{height:'88%'}}/></div>
        <div className="monitor-axis"><span>09:00</span><span>09:15</span><span>09:30</span><span>09:45</span><span>10:00</span></div>
      </div>
      <div className="monitor-feed"><div className="monitor-heading"><b>Activity stream</b><span className="feed-pulse">● DEMO</span></div>
        {events.map((event) => <div className="monitor-event" key={event.time}><span className={'event-dot '+event.tone}/><div><small>{event.time} · {event.name}</small><p>{event.action}</p><em>{event.state}</em></div></div>)}
      </div>
    </div>
    <p className="monitor-disclaimer">Illustrative interface preview. Agent availability and execution metrics will reflect connected services when enabled.</p>
  </div>;
}

export function AgentHomeExperience() {
  return <main className="agent-marketing">
    <section className="agent-hero"><div className="agent-hero-glow"/><div className="agent-wrap agent-hero-grid">
      <div className="agent-hero-copy"><Eyebrow>THE AI WORKFORCE FOR YOUR BUSINESS</Eyebrow><h1>Give every goal<br/>a team of <span>AI agents.</span></h1><p>TriFusion AI brings specialist agents, people and business workflows together — so research, operations, growth and delivery can move forward with less manual coordination.</p>
        <div className="agent-hero-actions"><Link href="/register" className="agent-btn-primary">Build your AI workspace <ArrowUpRight size={17}/></Link><Link href="/agents" className="agent-btn-quiet"><Play size={15}/> Meet the agents</Link></div>
        <div className="agent-hero-proof"><span><Check/> Human-approved actions</span><span><Check/> One place to monitor work</span><span><Check/> Agents with clear roles</span></div>
      </div><AgentNetwork/>
    </div><div className="agent-wrap agent-hero-foot"><span>FROM A SINGLE TASK TO A COORDINATED WORKFORCE</span><span>PLAN <i/> DELEGATE <i/> REVIEW <i/> DELIVER</span></div></section>

    <section className="agent-section agent-light"><div className="agent-wrap"><div className="agent-section-head"><Eyebrow>MEET YOUR DIGITAL TEAM</Eyebrow><h2>Not one chatbot. A workforce<br/>of <span>specialist agents.</span></h2><p>Each agent has a clear responsibility. The orchestrator connects the work, while your people stay in control of important decisions.</p></div>
      <div className="agent-card-grid">{agents.slice(0,6).map((a,i)=><Link href={"/agents/"+a.name.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")} className="agent-card-link" key={a.name}><article className="agent-card"><div className="agent-card-top"><span className={'agent-icon icon-'+(i%4)}><a.icon size={21}/></span><span className={a.status==='Workspace foundation'?'status-core':'status-roadmap'}>{a.status}</span></div><small>{a.group} AGENT</small><h3>{a.name}</h3><p>{a.desc}</p><ul>{a.does.slice(0,2).map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul><span className="agent-for">Best for: {a.forWho}</span><span className="agent-detail-cta">Explore agent profile <ArrowUpRight size={14}/></span></article></Link>)}</div>
      <div className="agent-center-link"><Link href="/agents" className="agent-text-link">Explore the complete agent directory <ArrowRight size={16}/></Link></div>
    </div></section>

    <section className="agent-section agent-dark"><div className="agent-wrap agent-split"><div><Eyebrow>SEE THE WORK HAPPEN</Eyebrow><h2>Every task has a trail.<br/><span>Every agent has a role.</span></h2><p>See which agent picked up a task, what it is doing, where it is waiting and what needs your attention. No mystery automation running in the background.</p><ul className="agent-feature-list"><li><Activity/> Workflow run history and step-by-step progress</li><li><Radio/> Agent status, queues and recent activity</li><li><LockKeyhole/> Approval checkpoints for sensitive actions</li><li><BarChart3/> Workload, completion and exception insights</li></ul><Link href="/agent-monitoring" className="agent-btn-light">Explore agent monitoring <ArrowUpRight size={16}/></Link></div><MonitorPreview/></div></section>

    <section className="agent-section agent-light"><div className="agent-wrap"><div className="agent-section-head"><Eyebrow>HOW MULTI-AGENT WORKS</Eyebrow><h2>One request. A coordinated<br/><span>chain of work.</span></h2><p>Instead of asking one assistant to do everything, TriFusion can organise a goal into focused steps with clear handoffs and review points.</p></div>
      <div className="agent-steps"><article><b>01</b><span><Compass/></span><h3>Tell it the outcome</h3><p>Describe the result you need in plain language. Add the relevant project or business context.</p></article><article><b>02</b><span><Workflow/></span><h3>Plan and delegate</h3><p>The orchestrator breaks the request into smaller jobs and routes each job to a suitable specialist.</p></article><article><b>03</b><span><Bot/></span><h3>Specialists do their part</h3><p>Agents research, draft, analyse or prepare work in parallel where the task allows it.</p></article><article><b>04</b><span><ShieldCheck/></span><h3>Review and deliver</h3><p>Results are combined, exceptions are surfaced and approval is requested before sensitive actions.</p></article></div>
    </div></section>

    <section className="agent-section agent-usecases"><div className="agent-wrap"><div className="agent-section-head"><Eyebrow>BUILT FOR REAL TEAMS</Eyebrow><h2>Give every department<br/>a <span>smarter starting point.</span></h2><p>Start with the work that consumes time today. Expand your agent workforce as your processes mature.</p></div>
      <div className="agent-use-grid">{[
        ['Founders & owners','Get a daily business brief, surface blockers, compare options and keep important work visible.','Priorities · Decisions · Oversight'],
        ['Sales teams','Research prospects, prepare outreach drafts, summarise calls and keep follow-ups from slipping.','Prospecting · Follow-ups · Pipeline'],
        ['Marketing teams','Turn campaign goals into content plans, channel-specific drafts and performance takeaways.','Campaigns · Content · Reporting'],
        ['Operations teams','Coordinate recurring checklists, monitor handoffs, spot delays and prepare status reports.','Processes · Workflows · Exceptions'],
        ['Product & engineering','Break down requirements, research solutions, prepare code reviews and organise QA checks.','Planning · Development · QA'],
        ['Customer support','Classify incoming requests, find relevant knowledge and prepare consistent response drafts.','Tickets · Knowledge · Escalation'],
      ].map(([title,desc,tags])=><article key={title}><span className="usecase-mark"><Sparkles size={17}/></span><h3>{title}</h3><p>{desc}</p><small>{tags}</small></article>)}</div>
    </div></section>

    <section className="agent-section agent-light"><div className="agent-wrap"><div className="agent-section-head"><Eyebrow>YOU SET THE AUTONOMY</Eyebrow><h2>Start with assistance.<br/><span>Scale with confidence.</span></h2><p>Not every task should run on autopilot. Choose the right level of agent involvement for the risk and importance of the work.</p></div><div className="agent-autonomy-grid"><article><span>LEVEL 01</span><h3>Assist</h3><p>The agent researches, explains, summarises and recommends. Your team decides what happens next.</p><small>Best for: research, analysis, planning</small></article><article><span>LEVEL 02</span><h3>Prepare</h3><p>The agent creates drafts, task plans, reports and proposed updates. A person reviews before anything is sent or changed.</p><small>Best for: sales drafts, campaign plans, project updates</small></article><article><span>LEVEL 03</span><h3>Execute with approval</h3><p>The agent can carry out permitted workflow steps after the required approval, with outcomes and exceptions visible.</p><small>Best for: repeatable, low-risk operations</small></article></div></div></section>

    <section className="agent-section agent-light"><div className="agent-wrap agent-roadmap"><div><Eyebrow>THE AGENT ROADMAP</Eyebrow><h2>A growing team.<br/><span>Clear priorities.</span></h2><p>See the intended direction of the agent ecosystem. Availability labels distinguish the current workspace experience from planned specialist agents.</p><Link href="/agents" className="agent-text-link">View agent roadmap <ArrowRight size={16}/></Link></div><div className="roadmap-list"><div><span className="roadmap-bullet now"/> <b>Core experience</b><small>Workspace AI foundation and orchestration direction</small><em>NOW</em></div><div><span className="roadmap-bullet next"/> <b>Research & knowledge</b><small>Research, document understanding and insights</small><em>NEXT</em></div><div><span className="roadmap-bullet next"/> <b>Business operations</b><small>Sales, marketing, support and people workflows</small><em>PLANNED</em></div><div><span className="roadmap-bullet later"/> <b>Advanced specialist agents</b><small>Engineering, finance, compliance and deeper automation</small><em>PLANNED</em></div></div></div></section>

    <section className="agent-final-cta"><div className="agent-wrap"><Eyebrow>MAKE YOUR NEXT MOVE</Eyebrow><h2>Stop coordinating every little thing.<br/><span>Start directing the work.</span></h2><p>Build a workspace where people and AI agents can move toward the same outcome.</p><div><Link href="/register" className="agent-btn-primary">Get started with TriFusion AI <ArrowUpRight size={17}/></Link><Link href="/contact" className="agent-btn-quiet">Talk to our team <ArrowRight size={16}/></Link></div></div></section>
  </main>;
}

export function AgentsDirectory() {
  return <main className="agent-marketing"><section className="agent-subhero"><div className="agent-wrap"><Eyebrow>THE AGENT DIRECTORY</Eyebrow><h1>Meet the agents<br/><span>behind the work.</span></h1><p>Explore what each specialist is designed to do, who benefits from it and how it fits into a coordinated workflow.</p></div></section><section className="agent-section agent-light"><div className="agent-wrap"><div className="agent-directory-grid">{agents.map((a,i)=><Link href={"/agents/"+a.name.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")} className="agent-directory-link" key={a.name}><article className="agent-directory-card"><div className="agent-card-top"><span className={'agent-icon icon-'+(i%4)}><a.icon size={22}/></span><span className={a.status==='Workspace foundation'?'status-core':'status-roadmap'}>{a.status}</span></div><small>{a.group}</small><h2>{a.name}</h2><p>{a.desc}</p><h4>What it can help with</h4><ul>{a.does.map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul><div className="agent-for">Designed for: {a.forWho}</div><span className="agent-detail-cta">Explore this agent <ArrowUpRight size={15}/></span></article></Link>)}</div><p className="agent-note">Roadmap items describe planned product capabilities, not a claim that these agents are currently deployed or executing tasks in your workspace.</p></div></section></main>;
}

export function AgentMonitoringPage() {
  return <main className="agent-marketing"><section className="agent-subhero"><div className="agent-wrap"><Eyebrow>AGENT OPERATIONS & OBSERVABILITY</Eyebrow><h1>Know what your agents<br/><span>are doing. Always.</span></h1><p>A clear view of workflow runs, agent handoffs, queues, approvals, exceptions and outcomes — designed to keep people in control.</p></div></section><section className="agent-section agent-dark"><div className="agent-wrap"><MonitorPreview/><div className="monitor-explain-grid"><article><Activity/><h3>Run visibility</h3><p>Follow a workflow from the first request through every step and handoff.</p></article><article><Radio/><h3>Agent health</h3><p>Understand whether an agent is available, working, queued, paused or needs attention.</p></article><article><ShieldCheck/><h3>Human approvals</h3><p>Pause sensitive actions for review and keep a clear record of decisions.</p></article><article><BarChart3/><h3>Operational insights</h3><p>Review completion trends, delays, retries and recurring exceptions.</p></article></div><p className="agent-note dark-note">This is an illustrative monitoring experience. Real-time status, run logs and performance metrics must be connected to actual agent execution data before being presented as live production telemetry.</p></div></section></main>;
}
