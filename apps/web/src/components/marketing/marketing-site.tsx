import Link from 'next/link';
import {
  ArrowUpRight, ArrowRight, Sparkles, ShieldCheck, Workflow, BrainCircuit,
  Layers3, Gauge, Users2, ChartNoAxesCombined, Database, LockKeyhole,
  Bot, Blocks, Zap, Check, Play, Orbit, Network, Code2, Globe2,
} from 'lucide-react';

const navItems = [
  { label: 'Platform', href: '/platform' },
  { label: 'Features', href: '/features' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Technology', href: '/technology' },
  { label: 'Security', href: '/security' },
  { label: 'Pricing', href: '/pricing' },
];

const capabilities = [
  { icon: BrainCircuit, number: '01', title: 'AI that understands your work', text: 'Turn scattered context into useful summaries, thoughtful recommendations and next steps. Keep intelligence close to the work, not in another disconnected tab.', tag: 'Context-aware AI', tone: 'violet' },
  { icon: Workflow, number: '02', title: 'Projects move with purpose', text: 'Bring projects, milestones, tasks and client work into one connected operating rhythm. Make ownership and progress visible to everyone.', tag: 'Project operations', tone: 'coral' },
  { icon: Users2, number: '03', title: 'One workspace for every team', text: 'Create personal and company workspaces with role-aware access. Give each person the context and permissions they need.', tag: 'Multi-workspace', tone: 'teal' },
];

const modules = [
  { icon: Layers3, title: 'Workspace OS', desc: 'A connected home for people, projects, clients and the everyday work that moves your business forward.', href: '/platform#workspace' },
  { icon: Bot, title: 'AI Copilot', desc: 'Project summaries, weekly reports and practical recommendations grounded in workspace context.', href: '/platform#ai' },
  { icon: Workflow, title: 'Project management', desc: 'Plan work, assign ownership, follow milestones and keep delivery moving.', href: '/features#projects' },
  { icon: Users2, title: 'Client & team hub', desc: 'Keep client records, team activity, notifications and collaboration in sync.', href: '/features#collaboration' },
  { icon: ChartNoAxesCombined, title: 'Insights & analytics', desc: 'Understand workload, project health and operational momentum at a glance.', href: '/features#analytics' },
  { icon: ShieldCheck, title: 'Trust & governance', desc: 'Tenant boundaries, role-based permissions and auditable activity by design.', href: '/security' },
];

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text: string; light?: boolean }) {
  return <div className={\`section-heading \${light ? 'section-heading-light' : ''}\`}><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2><p>{text}</p></div>;
}

function ProductPreview() {
  return <div className="preview-scene" aria-label="Illustrative TriFusion AI workspace preview">
    <div className="preview-orbit preview-orbit-one" /><div className="preview-orbit preview-orbit-two" />
    <div className="preview-glow" />
    <div className="preview-window">
      <div className="preview-topbar"><div className="preview-brand"><span className="brand-mark-mini">✳</span> trifusion <b>AI</b></div><div className="preview-top-actions"><i /><i /><i /></div></div>
      <div className="preview-body">
        <aside className="preview-sidebar"><span className="preview-side-active">⌂ <small>Overview</small></span><span>▦ <small>Projects</small></span><span>◉ <small>AI assistant</small></span><span>♧ <small>Team</small></span><span>▤ <small>Analytics</small></span><div className="preview-side-bottom">⚙ <small>Settings</small></div></aside>
        <div className="preview-main"><div className="preview-welcome"><div><small>MONDAY, DECEMBER 01</small><h3>Good morning, team <span>✦</span></h3><p>Here’s what’s happening across your workspace.</p></div><span className="preview-avatar">AK</span></div>
          <div className="preview-stat-grid"><div className="preview-stat"><small>Active projects</small><strong>24 <em>↗ 12%</em></strong><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/></div></div><div className="preview-stat"><small>Tasks completed</small><strong>186 <em>↗ 8.4%</em></strong><div className="mini-line">╱╲_╱╲╱╲</div></div><div className="preview-stat"><small>Team velocity</small><strong>92.8%</strong><div className="mini-progress"><i/></div></div></div>
          <div className="preview-lower"><div className="preview-panel"><div className="preview-panel-head"><b>Project momentum</b><small>Last 7 days⌄</small></div><div className="chart-lines"><div className="chart-grid-lines"/><svg viewBox="0 0 420 120" role="img" aria-label="Illustrative rising project activity chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#9c83ff" stopOpacity=".32"/><stop offset="1" stopColor="#9c83ff" stopOpacity="0"/></linearGradient></defs><path d="M0 94 C35 80 42 91 75 68 S120 82 155 52 S205 70 240 42 S290 55 325 26 S375 42 420 8 L420 120 L0 120Z" fill="url(#chartFill)"/><path d="M0 94 C35 80 42 91 75 68 S120 82 155 52 S205 70 240 42 S290 55 325 26 S375 42 420 8" fill="none" stroke="#9c83ff" strokeWidth="3" strokeLinecap="round"/></svg></div><div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div><div className="preview-panel preview-activity"><div className="preview-panel-head"><b>AI activity</b><span className="live-indicator">LIVE</span></div><div className="activity-row"><span className="activity-icon">✦</span><div><b>Weekly report generated</b><small>Operations workspace · just now</small></div></div><div className="activity-row"><span className="activity-icon peach">↗</span><div><b>Project risk detected</b><small>Website redesign · 4 min ago</small></div></div><div className="activity-row"><span className="activity-icon mint">✓</span><div><b>Milestone completed</b><small>Mobile app launch · 12 min ago</small></div></div></div></div>
        </div>
      </div>
    </div>
    <div className="float-card float-card-ai"><span className="float-icon">✦</span><div><b>AI copilot</b><small>Insights are ready</small></div><span className="float-pulse"/></div>
    <div className="float-card float-card-secure"><span className="secure-icon">✓</span><div><b>Workspace protected</b><small>Access policies active</small></div></div>
    <div className="float-card float-card-sync"><span>↗</span><div><b>Everything in sync</b><small>Teams · projects · AI</small></div></div>
  </div>;
}

export function MarketingHome() {
  return <main className="marketing-site">
    <section className="hero-section"><div className="hero-noise"/><div className="hero-grid"/>
      <div className="marketing-container hero-layout"><div className="hero-copy">
        <div className="hero-kicker"><span className="kicker-spark">✳</span> THE INTELLIGENT WORKSPACE</div>
        <h1>Make work flow.<br/><span>Make intelligence</span><br/>work for you.</h1>
        <p className="hero-description">Your business, projects, people and AI — finally working as one. TriFusion AI brings the moving parts of modern work into a single, beautifully connected workspace.</p>
        <div className="hero-actions"><Link className="button-primary" href="/register">Build your workspace <ArrowUpRight size={17}/></Link><Link className="button-quiet" href="/platform"><span className="play-circle"><Play size={12} fill="currentColor"/></span> Explore the platform</Link></div>
        <div className="hero-proof"><div className="proof-avatars"><span>AK</span><span>TR</span><span>AI</span></div><div><b>Built for focused teams</b><small>One workspace. More meaningful work.</small></div><div className="proof-divider"/><div className="proof-lock"><ShieldCheck size={17}/><span>Secure by design</span></div></div>
      </div><ProductPreview/></div>
      <div className="hero-bottom marketing-container"><span>ONE CONNECTED WORKSPACE</span><div><span>PLAN</span><i/> <span>COLLABORATE</span><i/> <span>CREATE</span><i/> <span>GROW</span></div><span className="hero-scroll">SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="trust-strip"><div className="marketing-container trust-inner"><span>THE WORK OS FOR AMBITIOUS TEAMS</span><div><b>PEOPLE</b><i/> <b>PROJECTS</b><i/> <b>CLIENTS</b><i/> <b>INTELLIGENCE</b><i/> <b>INSIGHTS</b></div></div></section>
    <section className="section-pad intro-section"><div className="marketing-container"><SectionHeading eyebrow="THE BIGGER PICTURE" title="Less tool switching. More forward motion." text="Work gets complicated when context is scattered. TriFusion AI gives your team one connected place to plan, deliver, collaborate and make better decisions."/><div className="capability-grid">{capabilities.map((item) => <article className={\`capability-card tone-\${item.tone}\`} key={item.number}><div className="capability-top"><span>{item.number}</span><item.icon size={22}/></div><h3>{item.title}</h3><p>{item.text}</p><span className="capability-tag">{item.tag}<ArrowUpRight size={14}/></span></article>)}</div></div></section>
    <section className="section-pad modules-section"><div className="marketing-container"><div className="section-row"><SectionHeading eyebrow="A CONNECTED ECOSYSTEM" title="One platform. Every moving part." text="Explore the building blocks that bring your operation together."/><Link href="/platform" className="text-link">Explore all capabilities <ArrowUpRight size={16}/></Link></div><div className="module-grid">{modules.map((item, index) => <Link href={item.href} className="module-card" key={item.title}><span className={\`module-icon module-icon-\${index % 3}\`}><item.icon size={21}/></span><span className="module-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.desc}</p><span className="module-link">Discover capability <ArrowUpRight size={15}/></span></Link>)}</div></div></section>
    <section className="section-pad intelligence-section"><div className="marketing-container intelligence-layout"><div className="intelligence-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> INTELLIGENCE, IN CONTEXT</span><h2>AI should move work forward. Not just generate words.</h2><p>TriFusion AI brings assistance into the flow of your workspace — helping teams understand project context, surface risks, create reports and decide what to do next.</p><ul><li><Check size={17}/> Summaries grounded in project activity</li><li><Check size={17}/> Actionable suggestions for teams</li><li><Check size={17}/> A clearer view of what needs attention</li></ul><Link href="/features#ai" className="button-light">Explore AI capabilities <ArrowUpRight size={16}/></Link></div><div className="intelligence-visual"><div className="ai-glow"/><div className="ai-core"><span>✳</span><small>TRIFUSION INTELLIGENCE</small></div><div className="ai-node ai-node-one"><BrainCircuit size={18}/><span>Understand context</span></div><div className="ai-node ai-node-two"><Workflow size={18}/><span>Recommend actions</span></div><div className="ai-node ai-node-three"><ChartNoAxesCombined size={18}/><span>Reveal insights</span></div><div className="ai-ring ai-ring-one"/><div className="ai-ring ai-ring-two"/></div></div></section>
    <section className="section-pad workflow-section"><div className="marketing-container"><SectionHeading eyebrow="FROM CHAOS TO CLARITY" title="A calmer way to get important work done." text="A connected rhythm makes it easier to see what matters, bring people together and keep momentum visible."/><div className="workflow-steps"><div><span>01</span><Workflow size={22}/><h3>Bring it together</h3><p>Connect your projects, clients, people and workspace context.</p></div><div><span>02</span><Network size={22}/><h3>Make sense of it</h3><p>Use clear ownership, shared visibility and AI-assisted insights.</p></div><div><span>03</span><Zap size={22}/><h3>Move it forward</h3><p>Turn priorities into action and keep delivery on track.</p></div></div></div></section>
    <section className="section-pad security-band"><div className="marketing-container security-band-inner"><div><span className="eyebrow"><span className="eyebrow-dot"/> TRUST IS A FOUNDATION</span><h2>Built to keep every workspace in its lane.</h2><p>Thoughtful access boundaries, role-aware permissions and activity visibility help teams work with confidence.</p><Link href="/security" className="text-link">Explore security and governance <ArrowUpRight size={16}/></Link></div><div className="security-orbit"><div className="security-shield"><ShieldCheck size={45}/></div><span className="security-chip chip-a"><LockKeyhole size={15}/> Access control</span><span className="security-chip chip-b"><Database size={15}/> Tenant isolation</span><span className="security-chip chip-c"><Check size={15}/> Audit visibility</span></div></div></section>
    <section className="cta-section"><div className="marketing-container cta-inner"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> YOUR NEXT CHAPTER STARTS HERE</span><h2>Give good work a better place to happen.</h2><p>Bring your operation into focus with a workspace designed for people and powered by intelligence.</p><div className="hero-actions"><Link href="/register" className="button-light">Get started with TriFusion AI <ArrowUpRight size={17}/></Link><Link href="/solutions" className="button-outline-light">Find your solution <ArrowRight size={16}/></Link></div></div></section>
  </main>;
}

export type MarketingPageData = {
  eyebrow: string; title: string; accent: string; intro: string; image: string;
  sections: { eyebrow: string; title: string; text: string; bullets: string[] }[];
  cards: { icon: typeof BrainCircuit; title: string; text: string; href?: string }[];
  ctaTitle: string; ctaText: string;
};

export function MarketingDetailPage({ data }: { data: MarketingPageData }) {
  return <main className="marketing-site detail-page">
    <section className="detail-hero"><div className="detail-image" style={{ backgroundImage: \`linear-gradient(90deg, #111827 0%, rgba(17,24,39,.82) 48%, rgba(17,24,39,.34) 100%), url(\${data.image})\` }}/><div className="marketing-container detail-hero-content"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/>{data.eyebrow}</span><h1>{data.title} <span>{data.accent}</span></h1><p>{data.intro}</p><div className="hero-actions"><Link href="/register" className="button-light">Get started <ArrowUpRight size={17}/></Link><Link href="/contact" className="button-outline-light">Talk to our team <ArrowRight size={16}/></Link></div><div className="detail-hero-note"><span className="live-indicator">EXPLORE</span> A closer look at the TriFusion AI ecosystem</div></div></section>
    <section className="section-pad"><div className="marketing-container"><div className="detail-card-grid">{data.cards.map((card, i) => <article className="detail-card" key={card.title}><span className="detail-card-icon"><card.icon size={22}/></span><small>CAPABILITY 0{i + 1}</small><h3>{card.title}</h3><p>{card.text}</p>{card.href && <Link href={card.href} className="text-link">Learn more <ArrowUpRight size={15}/></Link>}</article>)}</div></div></section>
    {data.sections.map((section, index) => <section className={\`section-pad detail-section \${index % 2 ? 'detail-section-muted' : ''}\`} key={section.title}><div className="marketing-container detail-content-row"><div><span className="eyebrow"><span className="eyebrow-dot"/>{section.eyebrow}</span><h2>{section.title}</h2><p>{section.text}</p></div><ul className="detail-check-list">{section.bullets.map((bullet) => <li key={bullet}><span><Check size={16}/></span>{bullet}</li>)}</ul></div></section>)}
    <section className="cta-section"><div className="marketing-container cta-inner"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> LET'S MOVE FORWARD</span><h2>{data.ctaTitle}</h2><p>{data.ctaText}</p><div className="hero-actions"><Link href="/register" className="button-light">Create your workspace <ArrowUpRight size={17}/></Link><Link href="/solutions" className="button-outline-light">Explore solutions <ArrowRight size={16}/></Link></div></div></section>
  </main>;
}

export const pageData: Record<string, MarketingPageData> = {
  features: {
    eyebrow: 'CAPABILITIES / FEATURES', title: 'Everything your team needs.', accent: 'Connected.', intro: 'A thoughtful set of tools for planning projects, managing relationships, collaborating with your team and using AI to make the next move clearer.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: BrainCircuit, title: 'AI copilot', text: 'Generate project summaries, weekly reports and contextual suggestions to help teams make informed decisions.', href: '#ai' },
      { icon: Workflow, title: 'Projects & tasks', text: 'Organize delivery with project spaces, task ownership, deadlines, milestones and progress visibility.', href: '#projects' },
      { icon: Users2, title: 'Clients & collaboration', text: 'Keep client context, team activity, notifications and day-to-day coordination in one connected place.', href: '#collaboration' },
      { icon: ChartNoAxesCombined, title: 'Analytics & insights', text: 'See the shape of your work with project health, workload signals and operational reporting.', href: '#analytics' },
    ],
    sections: [
      { eyebrow: 'INTELLIGENCE / AI', title: 'A copilot that knows where the work lives.', text: 'Bring AI closer to the real context of your projects. Use assistance to summarize activity, prepare reports and identify practical next steps without losing the thread.', bullets: ['Project and workspace summaries', 'Weekly operational reports', 'Task and priority recommendations', 'Streaming-ready assistant experiences'] },
      { eyebrow: 'DELIVERY / PROJECTS', title: 'Turn plans into visible progress.', text: 'Create a clear path from kickoff to completion. Keep milestones, tasks, owners and due dates connected so teams know what matters next.', bullets: ['Project and task lifecycle management', 'Ownership, deadlines and milestones', 'Status tracking and activity history', 'Dedicated project and task detail views'] },
      { eyebrow: 'PEOPLE / COLLABORATION', title: 'Keep clients and teams in sync.', text: 'Give every relationship a shared home. Bring client records, team activity and notifications into the same operating picture.', bullets: ['Client records and project associations', 'Team and workspace activity', 'Notifications and collaboration workflows', 'Role-aware workspace experiences'] },
      { eyebrow: 'CLARITY / ANALYTICS', title: 'Understand momentum, not just metrics.', text: 'Use operational visibility to spot bottlenecks, understand progress and keep conversations focused on meaningful outcomes.', bullets: ['Project progress and status visibility', 'Workload and activity indicators', 'Operational reporting surfaces', 'A consistent view across workspaces'] },
    ], ctaTitle: 'Bring your work into focus.', ctaText: 'Explore a connected workspace for the work your team does every day.'
  },
  platform: {
    eyebrow: 'THE PLATFORM / OVERVIEW', title: 'Your operating system for', accent: 'better work.', intro: 'TriFusion AI brings the essential layers of modern business operations together — workspace, projects, people, intelligence and insight — with one connected experience.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Layers3, title: 'Workspace foundation', text: 'Personal and company workspaces with a clear structure for teams, clients and projects.' },
      { icon: BrainCircuit, title: 'Intelligence layer', text: 'AI assistance designed to work alongside project context and operational activity.' },
      { icon: Blocks, title: 'Connected modules', text: 'A modular experience spanning projects, tasks, clients, files, activity and analytics.' },
      { icon: LockKeyhole, title: 'Governance layer', text: 'Role-based access and workspace boundaries support secure collaboration.' },
    ],
    sections: [
      { eyebrow: '01 / WORKSPACE', title: 'A home for every kind of work.', text: 'Move between personal and organization workspaces while keeping the right context, people and permissions attached to each environment.', bullets: ['Personal and organization workspace modes', 'Workspace-aware navigation and context', 'Dedicated role-based experiences', 'Clear separation between tenants'] },
      { eyebrow: '02 / INTELLIGENCE', title: 'AI woven into the workflow.', text: 'The AI layer is designed to assist with the work already happening in your workspace — not create another disconnected destination.', bullets: ['Assistant experiences', 'Project summaries and reports', 'Action recommendations', 'Provider-ready AI service architecture'] },
      { eyebrow: '03 / CONNECTED MODULES', title: 'A modular system that works as one.', text: 'Core modules share a common workspace foundation, making it easier to navigate from a client to a project, from a project to tasks and from activity to insight.', bullets: ['Projects, tasks and clients', 'Files, activity and notifications', 'Analytics and workspace settings', 'Consistent application patterns'] },
    ], ctaTitle: 'See how the platform fits your team.', ctaText: 'Start with the connected workspace and grow into the capabilities you need.'
  },
  solutions: {
    eyebrow: 'SOLUTIONS / WHO IT IS FOR', title: 'Built around the way', accent: 'you work.', intro: 'Different teams have different rhythms. TriFusion AI gives individuals, growing companies, agencies and delivery teams a shared foundation with room for their own workflows.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Users2, title: 'Growing teams', text: 'Bring people, priorities and project delivery into one shared operating rhythm.' },
      { icon: Globe2, title: 'Digital agencies', text: 'Connect client relationships, project delivery, team activity and reporting.' },
      { icon: Code2, title: 'IT & product teams', text: 'Coordinate delivery, ownership, milestones and technical work across projects.' },
      { icon: Orbit, title: 'Independent professionals', text: 'Create a focused personal workspace for clients, projects and daily priorities.' },
    ],
    sections: [
      { eyebrow: 'FOR GROWING BUSINESSES', title: 'Make the moving parts move together.', text: 'As teams grow, context spreads across tools and conversations. Bring the essentials together so ownership and progress stay visible.', bullets: ['A shared workspace for the team', 'Projects, tasks and client context', 'Role-aware access for different members', 'Operational activity and insights'] },
      { eyebrow: 'FOR AGENCIES', title: 'Keep client delivery connected.', text: 'Give every client engagement a clear home, connect it to project work and help your team stay aligned from kickoff through delivery.', bullets: ['Client and project associations', 'Milestones, tasks and ownership', 'Team coordination and activity', 'Reporting-ready project visibility'] },
      { eyebrow: 'FOR PRODUCT & IT TEAMS', title: 'Bring clarity to complex delivery.', text: 'Make work easier to follow across contributors, priorities and milestones with connected project and task workflows.', bullets: ['Structured project spaces', 'Task ownership and deadlines', 'Progress and activity visibility', 'AI-assisted summaries and next steps'] },
    ], ctaTitle: 'Find your team’s flow.', ctaText: 'Start with the workflows that matter most to your operation.'
  },
  security: {
    eyebrow: 'SECURITY / TRUST & GOVERNANCE', title: 'Trust is not a feature.', accent: 'It is the foundation.', intro: 'A workspace should make collaboration easier without making boundaries unclear. TriFusion AI is designed around tenant-aware access, role-based permissions and operational visibility.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Database, title: 'Tenant boundaries', text: 'Workspace context is designed to keep organization data separated across tenant boundaries.' },
      { icon: ShieldCheck, title: 'Role-based access', text: 'Permissions help ensure people see and manage the resources appropriate to their role.' },
      { icon: LockKeyhole, title: 'Authentication controls', text: 'Account access flows and session handling are part of the platform security foundation.' },
      { icon: Gauge, title: 'Operational visibility', text: 'Activity and audit-oriented records support clearer operational oversight.' },
    ],
    sections: [
      { eyebrow: 'BOUNDARIES / MULTI-TENANCY', title: 'Keep workspace data in the right place.', text: 'Multi-tenant systems need more than a workspace switcher. Tenant context must be consistently applied throughout data access and application workflows.', bullets: ['Workspace-aware resource access', 'Tenant-scoped data operations', 'Explicit organization context', 'Isolation-oriented service design'] },
      { eyebrow: 'PERMISSIONS / RBAC', title: 'Access should follow responsibility.', text: 'Different roles have different responsibilities. Role-based policies help define which actions are available in workspace and platform contexts.', bullets: ['Owner, team admin, member and viewer roles', 'Dedicated platform staff roles', 'Policy-driven authorization checks', 'Clear separation of workspace and platform access'] },
      { eyebrow: 'VISIBILITY / GOVERNANCE', title: 'Make important activity easier to understand.', text: 'Activity records and operational visibility help teams understand what is happening across their workspace.', bullets: ['Activity history and event visibility', 'Consistent authorization boundaries', 'Security-conscious API patterns', 'Governance-focused operational design'] },
    ], ctaTitle: 'Build with confidence.', ctaText: 'Explore a workspace designed with boundaries and responsibility in mind.'
  },
  technology: {
    eyebrow: 'TECHNOLOGY / ENGINEERING', title: 'Modern foundations.', accent: 'Built to connect.', intro: 'A modern web experience, a structured application API and an AI service layer come together to support a connected business workspace.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Code2, title: 'Next.js application', text: 'A modern React and Next.js experience for public pages and authenticated workspaces.' },
      { icon: Network, title: 'NestJS API', text: 'A structured backend foundation for application services and API contracts.' },
      { icon: Database, title: 'PostgreSQL data layer', text: 'Relational data persistence with Prisma and a tenant-aware domain model.' },
      { icon: BrainCircuit, title: 'AI service layer', text: 'A dedicated service boundary for AI providers, orchestration and intelligent features.' },
    ],
    sections: [
      { eyebrow: 'APPLICATION / EXPERIENCE', title: 'A clear experience from browser to workspace.', text: 'The web application uses Next.js and React to deliver public marketing experiences alongside authenticated product workflows.', bullets: ['Next.js App Router architecture', 'Reusable UI and component foundations', 'Responsive application surfaces', 'SEO-aware public routes'] },
      { eyebrow: 'SERVICES / API', title: 'Structured services for connected workflows.', text: 'The NestJS API provides a modular application backend with REST and GraphQL capabilities, validation and domain-oriented modules.', bullets: ['Modular NestJS application', 'REST and GraphQL service surfaces', 'Typed request and response contracts', 'Centralized authentication and authorization'] },
      { eyebrow: 'DATA / AI', title: 'A foundation for useful intelligence.', text: 'PostgreSQL and Prisma provide the core relational data foundation while dedicated AI services keep model integrations behind a service boundary.', bullets: ['PostgreSQL with Prisma ORM', 'Tenant-aware domain model', 'Dedicated AI service integration', 'Background processing and operational jobs'] },
    ], ctaTitle: 'Explore the technology behind the experience.', ctaText: 'See how a connected architecture supports the work your team does.'
  },
  pricing: {
    eyebrow: 'PRICING / PLANS', title: 'A better workspace.', accent: 'A clearer way forward.', intro: 'Start by exploring the platform and the workflows your team needs. Plan and packaging details can evolve as the product matures — talk to us about the right fit for your organization.',
    image: 'https://images.unsplash.com/photo-1460925895917-af780d5a7d3a?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Users2, title: 'Individual workspace', text: 'A focused environment for personal projects, clients and everyday priorities.' },
      { icon: BriefcaseIcon, title: 'Team workspace', text: 'A shared foundation for team coordination, projects and collaboration.' },
      { icon: Layers3, title: 'Business workspace', text: 'A connected operating environment for organizations with multiple teams and workflows.' },
    ],
    sections: [
      { eyebrow: 'START / EXPLORE', title: 'Understand the workflows before you scale.', text: 'Explore the product capabilities and identify which parts of the platform best match your current way of working.', bullets: ['Discover the platform modules', 'Map your team’s key workflows', 'Review workspace and role needs', 'Plan a practical adoption path'] },
      { eyebrow: 'GROW / EXPAND', title: 'Build around your operating needs.', text: 'As your operation grows, your workspace can become the shared home for more people, projects and processes.', bullets: ['Bring more teams into shared workflows', 'Connect client and project operations', 'Adopt AI assistance where useful', 'Use insights to improve visibility'] },
    ], ctaTitle: 'Let’s find the right fit.', ctaText: 'Tell us about your team and the work you want to bring together.'
  },
  about: {
    eyebrow: 'ABOUT / OUR VISION', title: 'A more connected way', accent: 'to work.', intro: 'TriFusion AI is built around a simple belief: good work happens when people, context and intelligence come together — without unnecessary friction.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Orbit, title: 'Clarity over complexity', text: 'Make it easier to understand what matters and what needs to happen next.' },
      { icon: Users2, title: 'People at the center', text: 'Give teams shared context while respecting different roles and responsibilities.' },
      { icon: Sparkles, title: 'Useful intelligence', text: 'Bring AI into real workflows where it can help people move forward.' },
    ],
    sections: [
      { eyebrow: 'OUR BELIEF', title: 'Work should feel connected, not fragmented.', text: 'Modern teams juggle projects, clients, people, files and decisions across many disconnected surfaces. TriFusion AI aims to make that experience more coherent.', bullets: ['One connected workspace experience', 'A shared context for everyday work', 'AI designed to support real workflows', 'Clear foundations for teams to grow'] },
      { eyebrow: 'OUR APPROACH', title: 'Build thoughtfully. Improve continuously.', text: 'We focus on useful capabilities, clear product foundations and a consistent experience that can evolve with the needs of teams.', bullets: ['Practical, connected product modules', 'Security and governance as foundations', 'A modern, extensible technology stack', 'A product shaped around real work'] },
    ], ctaTitle: 'Let’s make work work better.', ctaText: 'Explore TriFusion AI and see what a connected workspace can make possible.'
  },
  contact: {
    eyebrow: 'CONTACT / LET’S TALK', title: 'Tell us what you want', accent: 'to make possible.', intro: 'Whether you are exploring a workspace for your team, evaluating the platform or looking for a product walkthrough, we would love to hear what you are working on.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=85',
    cards: [
      { icon: Users2, title: 'Talk about your team', text: 'Share how your people collaborate and where work feels disconnected.' },
      { icon: Workflow, title: 'Explore a workflow', text: 'Walk through the projects, clients and processes you want to bring together.' },
      { icon: BrainCircuit, title: 'See AI in context', text: 'Discuss where useful intelligence could make a difference to your operation.' },
    ],
    sections: [
      { eyebrow: 'WHAT TO EXPECT', title: 'A conversation focused on your work.', text: 'We will start with the way your team operates today, understand what you want to improve and help you explore relevant parts of TriFusion AI.', bullets: ['Your team and workspace requirements', 'The workflows you want to connect', 'Your product and integration questions', 'A practical next step for evaluation'] },
    ], ctaTitle: 'Ready when you are.', ctaText: 'Reach out to the TriFusion AI team and start a conversation.'
  },
};

function BriefcaseIcon(props: React.ComponentProps<typeof Layers3>) { return <Layers3 {...props}/>; }
