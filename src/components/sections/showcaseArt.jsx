// Product banners + artwork for the featured Work stack (formerly the AppShowcase carousel).
import { useLayoutEffect, useRef } from 'react'
import { FiArrowUpRight, FiBarChart2, FiCheck, FiChevronDown, FiCpu, FiGrid, FiMoreHorizontal, FiPlus, FiSearch, FiUsers, FiZap } from 'react-icons/fi'
import './showcaseArt.css'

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

export function ProductArtwork({ app }) {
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
          {app.image ? <figure className="product-image"><img src={app.image} alt={app.imageAlt} width={app.id === 'cabotto' ? 1580 : 766} height={app.id === 'cabotto' ? 887 : 695} loading="lazy" decoding="async" /><figcaption>{app.name} / Web & mobile experience</figcaption></figure> : app.id === 'crm' ? <CrmArtwork /> : <AnalyticsArtwork />}
        </div>
      </div>
    </div>
  )
}
