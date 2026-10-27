import { useState } from 'react'
import { FiArrowUpRight, FiBarChart2, FiCheck, FiCommand, FiGrid, FiLayers, FiSearch, FiUsers, FiZap } from 'react-icons/fi'
import ScrollLink from '../ScrollLink'

const apps = [
  { name: 'Cabotto', type: 'Creator monetization', title: 'A home for creators.\nAn engine for growth.', description: 'Subscriptions, live streaming, payments, and analytics — brought together in one seamless creator experience.', accent: '#b8f373', label: 'Creator overview', metric: 'Subscriptions', value: 'Recurring', secondary: 'Audience', secondaryValue: 'Connected', chart: 'Revenue overview', tags: ['React', 'Node.js', 'Stripe', 'AWS S3'], features: ['Recurring subscriptions', 'Real-time conversations', 'Creator analytics'] },
  { name: 'AI CRM', type: 'Customer intelligence', title: 'Less busywork.\nMore meaningful connections.', description: 'An intelligent workspace that connects lead scoring, personalized campaigns, and customer conversations.', accent: '#c4b5fd', label: 'Sales workspace', metric: 'Lead scoring', value: 'AI-powered', secondary: 'Campaigns', secondaryValue: 'Personalized', chart: 'Pipeline overview', tags: ['React', 'Node.js', 'OpenAI', 'MongoDB'], features: ['Predictive lead scoring', 'Context-aware email drafts', 'Live customer support'] },
  { name: 'Smart Analytics', type: 'Data & automation', title: 'Complex data.\nClearer decisions.', description: 'A focused analytics experience for real-time events, automated reports, and the workflows that keep teams moving.', accent: '#7dd3fc', label: 'Analytics workspace', metric: 'Telemetry', value: 'Real-time', secondary: 'Reporting', secondaryValue: 'Automated', chart: 'Activity overview', tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker'], features: ['Live event dashboards', 'Scheduled reporting', 'Role-based access'] },
]

export default function AppShowcase() {
  const [active, setActive] = useState(0)
  const app = apps[active]

  return (
    <section id="app-showcase" className="app-showcase section-padding" aria-labelledby="showcase-title" style={{ '--app-accent': app.accent }}>
      <div className="container-wide">
        <div className="showcase-heading" data-reveal>
          <div><p className="eyebrow text-brand-deep mb-5"><span className="eyebrow-line" /> From idea to experience</p><h2 id="showcase-title" className="display-font text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[1.02]">Real products.<br /><span className="serif-accent text-brand-deep">Remarkable experiences.</span></h2></div>
          <p className="max-w-sm text-slate-600 text-[15px] leading-relaxed">A closer look at the apps I build — thoughtful interfaces on the surface, powerful engineering underneath.</p>
        </div>
        <div className="showcase-selector" role="group" aria-label="Choose an app preview">
          {apps.map((item, i) => <button key={item.name} type="button" aria-pressed={active === i} aria-controls="app-preview" onClick={() => setActive(i)} className={active === i ? 'is-active' : ''}><span className="font-mono text-[10px] opacity-50">0{i + 1}</span>{item.name}<FiArrowUpRight aria-hidden="true" /></button>)}
        </div>
        <div id="app-preview" className="showcase-banner">
          <div className="showcase-copy">
            <span className="showcase-kicker"><span /> {app.type}</span>
            <h3 className="display-font whitespace-pre-line">{app.title}</h3>
            <p>{app.description}</p>
            <ScrollLink to="projects" className="showcase-link">Explore the work <FiArrowUpRight /></ScrollLink>
            <div className="showcase-tech">{app.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
          <div className="showcase-art" role="img" aria-label={`${app.name} illustrative dashboard and mobile interface preview. Sample data, not a live application.`}>
            <div className="app-window" aria-hidden="true">
              <div className="app-chrome"><span /><span /><span /><p>{app.name.toLowerCase().replaceAll(' ', '-')}.app / overview</p><FiCommand /></div>
              <div className="app-workspace">
                <aside className="app-sidebar"><b><FiLayers /> {app.name}</b><span className="selected"><FiGrid /> Overview</span><span><FiBarChart2 /> Analytics</span><span><FiUsers /> Community</span><span><FiZap /> Automations</span><div className="sidebar-bottom"><span className="avatar">DG</span> Your workspace</div></aside>
                <div className="app-dashboard">
                  <div className="dashboard-top"><span>Workspace / Overview</span><FiSearch /><span className="avatar">DG</span></div>
                  <div className="dashboard-welcome"><span className="font-mono text-[9px] uppercase tracking-widest">Your next big thing starts here</span><h4>{app.label}</h4><p>Everything you need. All in one place.</p></div>
                  <div className="dashboard-stats"><div><span>{app.metric}</span><strong>{app.value}</strong><small><FiCheck /> Built to scale</small></div><div><span>{app.secondary}</span><strong>{app.secondaryValue}</strong><small><FiZap /> Always in sync</small></div></div>
                  <div className="dashboard-chart"><div><b>{app.chart}</b><span>Sample activity · 7 days</span></div><div className="chart-bars">{[32, 48, 38, 65, 53, 76, 60, 84, 72, 96, 82, 100].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><div className="chart-axis"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
                  <div className="dashboard-footer"><span><i /> All systems operational</span><span>Made for your everyday.</span></div>
                </div>
              </div>
            </div>
            <div className="app-phone" aria-hidden="true"><div className="phone-island" /><div className="phone-top"><FiLayers /><span>9:41</span></div><p>Your workspace,<br /><strong>on the go.</strong></p><div className="phone-orbit"><FiZap /></div><div className="phone-card"><span>{app.metric}</span><strong>{app.value}</strong><div className="phone-spark">{[30, 45, 35, 60, 50, 75, 65, 90].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div><div className="phone-bottom"><FiGrid /><FiBarChart2 /><FiUsers /></div></div>
            <div className="app-floating-label" aria-hidden="true"><span><FiCheck /></span><div>Thoughtfully designed.<br /><b>Engineered to perform.</b></div></div>
          </div>
          <div className="showcase-caption"><span>INTERFACE CONCEPT / {app.name.toUpperCase()}</span><span>Web + mobile · Full-stack development</span></div>
        </div>
        <div className="showcase-features" aria-live="polite">{app.features.map((feature, i) => <div key={feature}><span className="font-mono text-xs text-brand">0{i + 1}</span><FiCheck className="text-brand" /><span>{feature}</span></div>)}</div>
      </div>
    </section>
  )
}
