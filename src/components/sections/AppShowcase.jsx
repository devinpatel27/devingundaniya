import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiBarChart2, FiCheck, FiChevronDown, FiCpu, FiGrid, FiMoreHorizontal, FiPause, FiPlay, FiPlus, FiSearch, FiUsers, FiZap } from 'react-icons/fi'
import ScrollLink from '../ScrollLink'
import './AppShowcase.css'

const apps = [
  {
    id: 'cabotto', name: 'Cabotto', type: 'The creator economy, connected',
    title: 'Your content.\nYour community.\nYour business.',
    description: 'A social home for creators to share their world, go live, and turn an engaged community into a thriving business.',
    accent: '#f080cd', image: '/projects/cabotto-platform.png',
    imageAlt: 'Cabotto dark purple social platform with a creator feed, messages, subscriptions, and a matching mobile experience',
    tags: ['React', 'Node.js', 'Stripe', 'AWS S3'],
    features: ['Creator feeds & live streaming', 'Subscriptions & tips', 'Real-time community messaging'],
    caption: 'PRODUCT PREVIEW', note: 'Creator platform / Desktop + mobile',
  },
  {
    id: 'get2net0', name: 'get2net0', type: 'A community for a better planet',
    title: 'Small actions.\nShared purpose.\nReal connections.',
    description: 'A social experience centered on climate action. Discover communities, share ideas, and find people working toward the same future.',
    accent: '#00729b', image: '/projects/get2net0-platform.png',
    imageAlt: 'get2net0 light social platform with a climate action feed, community groups, collaborations, and a matching mobile app',
    tags: ['Social platform', 'Communities', 'Climate action'],
    features: ['Community discovery', 'Social feeds & conversations', 'Climate-focused collaboration'],
    caption: 'PRODUCT PREVIEW', note: 'Community platform / Desktop + mobile',
  },
  {
    id: 'crm', name: 'AI CRM', type: 'Customer intelligence, in flow',
    title: 'From first hello\nto the next\nbig opportunity.',
    description: 'An intelligent sales workspace that brings leads, conversations, and AI-assisted outreach into one clear pipeline.',
    accent: '#6550c9', tags: ['React', 'Node.js', 'OpenAI', 'MongoDB'],
    features: ['Predictive lead scoring', 'Context-aware email drafts', 'Live customer support'],
    caption: 'INTERFACE CONCEPT', note: 'Sales pipeline / AI-assisted workflows',
  },
  {
    id: 'analytics', name: 'Smart Analytics', type: 'Clarity at the speed of your data',
    title: 'See the signal.\nConnect the dots.\nMake your move.',
    description: 'A live command center for events, trends, and automated workflows. Turn a stream of complex data into a clear next step.',
    accent: '#6de4f1', tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker'],
    features: ['Live event dashboards', 'Scheduled reporting', 'Role-based access'],
    caption: 'INTERFACE CONCEPT', note: 'Real-time telemetry / Data visualization',
  },
]

const pipeline = [
  { title: 'New leads', color: '#9b8bda', cards: [{ company: 'Acme Studio', initials: 'AS', name: 'Website redesign', value: '$12,000', score: 92 }, { company: 'Orbit Labs', initials: 'OL', name: 'Platform integration', value: '$8,500', score: 87 }] },
  { title: 'In conversation', color: '#eab777', cards: [{ company: 'Forma', initials: 'FO', name: 'Growth partnership', value: '$24,000', score: 96 }, { company: 'Layers', initials: 'LA', name: 'Team workspace', value: '$6,000', score: 84 }] },
  { title: 'Ready to close', color: '#7cba9c', cards: [{ company: 'Mint & Co.', initials: 'MC', name: 'Enterprise rollout', value: '$32,000', score: 98 }] },
]

function CrmArtwork() {
  return (
    <div className="crm-artwork" role="img" aria-label="AI CRM interface concept showing a three-column sales pipeline and an AI email drafting assistant with sample leads">
      <div className="crm-window" aria-hidden="true">
        <div className="crm-topbar"><b><FiCpu /> orbit<span>crm</span></b><span><FiSearch /> Search your workspace <kbd>⌘ K</kbd></span><i>DG</i></div>
        <div className="crm-body">
          <aside className="crm-rail"><FiGrid /><FiUsers /><FiBarChart2 /><FiZap /></aside>
          <div className="crm-main">
            <div className="crm-breadcrumb">Workspace <span>/</span> Sales pipeline</div>
            <div className="crm-title"><div><p>MAKE EVERY CONNECTION COUNT</p><h4>Your next opportunity.</h4></div><span><FiPlus /> New lead</span></div>
            <div className="crm-toolbar"><b>Pipeline <FiChevronDown /></b><span>All deals · Sample workspace</span><span className="crm-avatars">AL&nbsp; JD&nbsp; +2</span></div>
            <div className="crm-board">{pipeline.map(column => <div className="crm-column" key={column.title}><div className="crm-column-title"><i style={{ background: column.color }} />{column.title}<span>{column.cards.length}</span></div>{column.cards.map(card => <div className="crm-deal" key={card.company}><div><span className="crm-company-icon">{card.initials}</span><FiMoreHorizontal /></div><h5>{card.company}</h5><p>{card.name}</p><strong>{card.value}</strong><footer><span><FiZap /> {card.score} AI score</span><i>JD</i></footer></div>)}<div className="crm-add"><FiPlus /> Add opportunity</div></div>)}</div>
          </div>
        </div>
      </div>
      <div className="crm-assistant" aria-hidden="true"><span><FiZap /> YOUR AI COPILOT <i /></span><h5>A warmer introduction.<br />Already drafted.</h5><p>Hi Jamie, loved your team’s latest launch. Here’s how we could build on that momentum…</p><footer><span><FiCheck /> Context-aware</span><b>Review draft <FiArrowUpRight /></b></footer></div>
      <span className="concept-label">Illustrative interface · Sample data</span>
    </div>
  )
}

function AnalyticsArtwork() {
  return (
    <div className="analytics-artwork" role="img" aria-label="Smart Analytics dark interface concept with a live event chart, traffic sources, and automation activity using sample data">
      <div className="analytics-window" aria-hidden="true">
        <div className="analytics-topbar"><b><FiBarChart2 /> pulse<span> / analytics</span></b><span><i /> LIVE WORKSPACE</span><FiMoreHorizontal /></div>
        <div className="analytics-body">
          <div className="analytics-title"><div><p>OVERVIEW / LAST 24 HOURS</p><h4>A clearer picture.</h4></div><span>Today <FiChevronDown /></span></div>
          <div className="analytics-metrics"><div><span>Events processed</span><strong>24,892<small>↗ 18.6%</small></strong></div><div><span>Active sessions</span><strong>1,284<small>↗ 12.4%</small></strong></div><div><span>Avg. response</span><strong>76<em>ms</em><small>↘ 8.2%</small></strong></div></div>
          <div className="analytics-graph"><div><b>Event stream</b><span><i /> Incoming events</span></div><div className="analytics-plot"><div className="plot-labels"><span>30k</span><span>20k</span><span>10k</span></div><svg viewBox="0 0 560 155" preserveAspectRatio="none"><defs><linearGradient id="event-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#5ce1e6" stopOpacity=".35" /><stop offset="100%" stopColor="#5ce1e6" stopOpacity="0" /></linearGradient></defs><path d="M0 135 L20 125 L40 130 L60 105 L80 112 L100 90 L120 102 L140 84 L160 95 L180 63 L200 78 L220 67 L240 84 L260 42 L280 51 L300 35 L320 63 L340 49 L360 59 L380 28 L400 44 L420 23 L440 38 L460 17 L480 35 L500 12 L520 26 L540 9 L560 17 L560 155 L0 155 Z" fill="url(#event-fill)" /><path d="M0 135 L20 125 L40 130 L60 105 L80 112 L100 90 L120 102 L140 84 L160 95 L180 63 L200 78 L220 67 L240 84 L260 42 L280 51 L300 35 L320 63 L340 49 L360 59 L380 28 L400 44 L420 23 L440 38 L460 17 L480 35 L500 12 L520 26 L540 9 L560 17" fill="none" stroke="#69e4e8" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg></div><div className="analytics-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span></div></div>
          <div className="analytics-bottom"><div><b>Traffic sources</b>{[['Web application', 76], ['Public API', 52], ['Background jobs', 32]].map(([name, width]) => <div className="source-row" key={name}><span>{name}</span><i><em style={{ width: `${width}%` }} /></i></div>)}</div><div><b>Automation activity</b><p><FiCheck /><span>Daily report generated<small>Just now · Completed</small></span></p><p><FiCheck /><span>Event stream synchronized<small>2 min ago · Completed</small></span></p></div></div>
        </div>
      </div>
      <div className="analytics-alert" aria-hidden="true"><span><FiZap /></span><div>From insight to action.<br /><b>Automatically.</b></div><FiCheck /></div>
      <span className="concept-label">Illustrative interface · Sample data</span>
    </div>
  )
}

function ProductArtwork({ app }) {
  const viewportRef = useRef(null)
  const canvasRef = useRef(null)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const canvas = canvasRef.current
    const fit = () => {
      const scale = Math.min(viewport.clientWidth / 650, viewport.clientHeight / canvas.offsetHeight, 1.2)
      canvas.style.setProperty('--art-scale', scale)
    }
    const observer = new ResizeObserver(fit)
    observer.observe(viewport)
    observer.observe(canvas)
    fit()
    return () => observer.disconnect()
  }, [])

  return (
    <div className="showcase-art">
      <div className="showcase-art-viewport" ref={viewportRef}>
        <div className="showcase-art-canvas" ref={canvasRef}>
          {app.image ? <figure className="product-image"><img src={app.image} alt={app.imageAlt} width={app.id === 'cabotto' ? 1580 : 766} height={app.id === 'cabotto' ? 887 : 695} decoding="async" /><figcaption>{app.name} / Web & mobile experience</figcaption></figure> : app.id === 'crm' ? <CrmArtwork /> : <AnalyticsArtwork />}
        </div>
      </div>
    </div>
  )
}

export default function AppShowcase() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => {
      setReducedMotion(motion.matches)
      if (motion.matches) setPaused(true)
    }
    const updateVisibility = () => setPageVisible(!document.hidden)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(sectionRef.current)
    motion.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    updateMotion()
    updateVisibility()
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (paused || hovered || focused || !visible || !pageVisible || reducedMotion) return
    const timer = window.setTimeout(() => setActive(index => (index + 1) % apps.length), 7000)
    return () => window.clearTimeout(timer)
  }, [active, paused, hovered, focused, visible, pageVisible, reducedMotion])

  const selectApp = index => {
    setActive(index)
    setPaused(true)
  }

  return (
    <section ref={sectionRef} id="app-showcase" className="app-showcase section-padding" aria-labelledby="showcase-title" aria-roledescription="carousel">
      <div className="container-wide">
        <div className="showcase-heading" data-reveal>
          <div><p className="eyebrow text-brand-deep mb-5"><span className="eyebrow-line" /> From idea to experience</p><h2 id="showcase-title" className="display-font text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[1.02]">Different products.<br /><span className="serif-accent text-brand-deep">Distinct experiences.</span></h2></div>
          <p className="max-w-sm text-slate-600 text-[15px] leading-relaxed">Creator communities, climate connections, intelligent sales, and live analytics. Every product deserves an experience of its own.</p>
        </div>
        <div className="showcase-controls">
          <div className="showcase-selector" role="group" aria-label="Choose an app preview">
            {apps.map((item, i) => <button key={item.id} type="button" aria-pressed={active === i} aria-controls="app-preview" onClick={() => selectApp(i)} className={active === i ? 'is-active' : ''}><span className="font-mono text-[10px] opacity-50">0{i + 1}</span>{item.name}<FiArrowUpRight aria-hidden="true" /></button>)}
          </div>
          {!reducedMotion && <button type="button" className="showcase-rotation" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play automatic product rotation' : 'Pause automatic product rotation'}>{paused ? <FiPlay /> : <FiPause />}<span>{paused ? 'Play' : 'Auto'}</span></button>}
        </div>
        <div id="app-preview" className="showcase-stage" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
          {apps.map((app, index) => (
            <div key={app.id} className={`showcase-slide ${active === index ? 'is-active' : ''}`} aria-hidden={active !== index} inert={active !== index ? '' : undefined} style={{ '--app-accent': app.accent }}>
              <div className={`showcase-banner showcase-${app.id}`}>
                <div className="showcase-copy">
                  <span className="showcase-kicker"><span /> {app.type}</span>
                  <h3 className="display-font whitespace-pre-line">{app.title}</h3>
                  <p>{app.description}</p>
                  <ScrollLink to="projects" className="showcase-link">Explore selected work <FiArrowUpRight /></ScrollLink>
                  <div className="showcase-tech">{app.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
                <ProductArtwork app={app} />
                <div className="showcase-caption"><span>{app.caption} / {app.name.toUpperCase()}</span><span>{app.note}</span></div>
              </div>
              <div className="showcase-features">{app.features.map((feature, i) => <div key={feature}><span className="font-mono text-xs text-brand">0{i + 1}</span><FiCheck className="text-brand" /><span>{feature}</span></div>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
