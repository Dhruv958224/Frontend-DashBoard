import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { clients, projects, finance, hiring, sales, modules, records, clientName } from './data';
import './styles.css';

// These small reusable components are used everywhere in the app.
function Button({ children, onClick, variant = 'primary', type = 'button' }) { return <button type={type} className={`btn btn-${variant}`} onClick={onClick}>{children}</button>; }
function Input({ value, onChange, placeholder = 'Search...' }) { return <input className="input" aria-label={placeholder} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}/>; }
function Card({ children, className = '' }) { return <section className={`card ${className}`}>{children}</section>; }
function Tag({ waiting, status }) { if (waiting === 'client') return <span className="tag tag-client">Waiting on client</span>; if (waiting === 'us') return <span className="tag tag-us">Waiting on us</span>; return <span className="tag tag-done">{status || 'Done'}</span>; }
function Tabs({ options, value, onChange }) { return <div className="tabs" role="tablist">{options.map(o => <button type="button" role="tab" aria-selected={value === o} className={value === o ? 'selected' : ''} key={o} onClick={() => onChange(o)}>{o}</button>)}</div>; }
function Empty({ text = 'No items found.' }) { return <div className="empty"><span className="empty-symbol">◎</span><strong>All clear</strong><p>{text}</p></div>; }
function Alert({ children }) { return <div className="alert"><span className="alert-icon">!</span><div>{children}</div></div>; }
function TableRow({ item, module, onOpen }) { return <button type="button" className="table-row" onClick={onOpen}><span className="row-icon">{module[0]}</span><span className="row-text"><strong>{item.title}</strong><small>{clientName(item.clientId)} · {module}{item.due ? ` · ${item.due}` : ''}</small></span><Tag waiting={item.waiting} status={item.status}/><span className="row-next">↗</span></button>; }
const everything = [
  ...projects.map(item => ({ ...item, module: 'Projects' })),
  ...finance.map(item => ({ ...item, module: 'Finance' })),
  ...hiring.map(item => ({ ...item, module: 'Hiring' })),
  ...sales.map(item => ({ ...item, module: 'Sales' }))
];

function App() {
  const [page, setPage] = useState('Home');
  const [role, setRole] = useState('All access');
  const [theme, setTheme] = useState('light');
  const [mobileNav, setMobileNav] = useState(false);
  const [selectedClient, setSelectedClient] = useState('c1');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [activeRecord, setActiveRecord] = useState(null);
  const available = role === 'Editor (2 apps)' ? ['Projects', 'Clients'] : modules;
  const navigate = next => { setPage(next); setSearch(''); setFilter('All'); setMobileNav(false); setActiveRecord(null); };
  const waitingClient = everything.filter(item => item.waiting === 'client');
  const waitingUs = everything.filter(item => item.waiting === 'us');
  const currentClient = clients.find(c => c.id === selectedClient) || clients[0];
  const clientItems = everything.filter(i => i.clientId === currentClient.id);
  function openClient(id) { setSelectedClient(id); navigate('Before the call'); }
  function visibleRows(list) { return list.filter(i => (filter === 'All' || (filter === 'Waiting on client' && i.waiting === 'client') || (filter === 'Waiting on us' && i.waiting === 'us')) && [i.title, i.module, i.status, clientName(i.clientId)].join(' ').toLowerCase().includes(search.toLowerCase())); }
  function listRows(list) { return list.length ? list.map(item => <TableRow key={item.id} item={item} module={item.module} onOpen={() => setActiveRecord(item)}/>) : <Empty text="Try a different search or filter."/>; }
  function SectionTitle({ title, description, action }) { return <div className="section-head"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>; }

  return <div className={`shell ${theme === 'dark' ? 'dark' : ''}`}>
    {mobileNav && <button className="scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)}/>}
    <aside className={`sidebar ${mobileNav ? 'show' : ''}`}>
      <button className="logo" onClick={() => navigate('Home')}><span className="logo-shape">✳</span><span>orbit<span className="logo-dot">.</span><small>ONE WORKSPACE</small></span></button>
      <p className="side-heading">WORKSPACE</p>
      <nav aria-label="Main navigation">
        <button className={`nav-link ${page === 'Home' ? 'active' : ''}`} onClick={() => navigate('Home')}><span>◫</span> Home</button>
        {available.map((mod, index) => <button key={mod} className={`nav-link ${page === mod ? 'active' : ''}`} onClick={() => navigate(mod)}><span>{['▦','◎','₹','♧','↗'][index] || '•'}</span>{mod}</button>)}
        {role === 'All access' && <button className={`nav-link ${page === 'Before the call' ? 'active' : ''}`} onClick={() => navigate('Before the call')}><span>◷</span> Before the call</button>}
      </nav>
      <p className="side-heading side-heading-later">TOOLS</p>
      <button className={`nav-link ${page === 'Design system' ? 'active' : ''}`} onClick={() => navigate('Design system')}><span>◈</span> Design system</button>
      <div className="sidebar-bottom"><div className="help-box"><strong>One place. Less switching.</strong><p>Projects, people and updates together.</p></div><div className="user-box"><span className="user-avatar">JD</span><span><strong>Jordan Davis</strong><small>{role === 'All access' ? 'Workspace admin' : 'Editor view'}</small></span></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="menu-button" onClick={() => setMobileNav(true)} aria-label="Open navigation">☰</button><span className="crumb">Workspace</span><span className="crumb-arrow">/</span><strong>{page}</strong></div><div className="top-right"><label className="role-select"><span>View as</span><select value={role} onChange={e => { setRole(e.target.value); navigate('Home'); }}><option>All access</option><option>Editor (2 apps)</option></select></label><button type="button" className="theme-button" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">{theme === 'light' ? '☾' : '☀'}</button><span className="user-avatar top-avatar">JD</span></div></header>
      <div className="content">
        {page === 'Home' && <>
          <div className="eyebrow">✦ YOUR DAILY OVERVIEW</div><div className="hero-title"><div><h1>Good morning, Jordan<span className="purple">.</span></h1><p>Here's what needs your attention across {available.length} parts of your workspace.</p></div><span className="date-chip">◷ Today · 10:00 AM</span></div>
          {role === 'Editor (2 apps)' ? <Alert>Editor view is on. You only see <strong>Projects</strong> and <strong>Clients</strong>. Finance, Hiring and Sales are hidden from your navigation and work feed.</Alert> : <Alert><strong>Client call in 10 minutes.</strong> Northstar Studio has an open approval, an unpaid invoice, and a pending proposal. <button className="text-link" onClick={() => openClient('c1')}>Open call brief →</button></Alert>}
          <div className="stat-grid">
            <Card className="stat"><span className="stat-icon orange">◷</span><strong>{(role === 'All access' ? waitingClient : projects.filter(i=>i.waiting==='client')).length}</strong><span>Waiting on client</span><small>Need their reply or approval</small></Card>
            <Card className="stat"><span className="stat-icon blue">↗</span><strong>{(role === 'All access' ? waitingUs : projects.filter(i=>i.waiting==='us')).length}</strong><span>Waiting on us</span><small>The next move is ours</small></Card>
            <Card className="stat"><span className="stat-icon green">▦</span><strong>{projects.filter(i=>i.status !== 'Done').length}</strong><span>Active projects</span><small>Across your clients</small></Card>
            <Card className="stat"><span className="stat-icon violet">◎</span><strong>{clients.length}</strong><span>Clients</span><small>Accounts in the workspace</small></Card>
          </div>
          <div className="columns"><Card><SectionTitle title="Work that needs a reply" description="Client-side blockers in one queue" action={<Tag waiting="client"/>}/>{listRows((role === 'All access' ? waitingClient : projects.filter(i=>i.waiting==='client').map(i=>({...i,module:'Projects'}))).slice(0,5))}</Card><Card><SectionTitle title="Our next actions" description="Things the team can move forward" action={<Tag waiting="us"/>}/>{listRows((role === 'All access' ? waitingUs : projects.filter(i=>i.waiting==='us').map(i=>({...i,module:'Projects'}))).slice(0,5))}</Card></div>
          <Card className="client-strip"><div><p className="mini-label">LATEST CLIENT MESSAGE</p><h3>{clients[0].name}</h3><p className="quote">{clients[0].lastSaid}</p><small>{clients[0].saidWhen} · {clients[0].contact}</small></div><Button variant="secondary" onClick={() => role === 'All access' ? openClient('c1') : navigate('Clients')}>{role === 'All access' ? 'View client brief →' : 'View clients →'}</Button></Card>
        </>}
        {page === 'Before the call' && role === 'All access' && <>
          <div className="eyebrow">◷ CLIENT CALL PREP</div><div className="hero-title"><div><h1>Before the client call<span className="purple">.</span></h1><p>Everything you need, without jumping between apps.</p></div><label className="select-client">Client <select value={selectedClient} onChange={e=>setSelectedClient(e.target.value)}>{clients.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label></div>
          <Card className="client-hero"><div className="client-id"><span className="client-avatar" style={{background:currentClient.color}}>{currentClient.initials}</span><div><p className="mini-label">CLIENT BRIEF</p><h2>{currentClient.name}</h2><p>{currentClient.industry} · Main contact: {currentClient.contact}</p></div></div><div className="call-time"><span>UPCOMING CALL</span><strong>{currentClient.nextCall}</strong><small>Discussion ready</small></div></Card>
          <Card className="message-card"><p className="mini-label">💬 LAST THING THE CLIENT SAID</p><blockquote>{currentClient.lastSaid}</blockquote><small>{currentClient.contact} · {currentClient.saidWhen}</small></Card>
          <div className="columns"><Card><SectionTitle title="Waiting on client" description="Things to ask about on the call" action={<Tag waiting="client"/>}/>{listRows(clientItems.filter(i=>i.waiting==='client'))}</Card><Card><SectionTitle title="Waiting on us" description="What we owe the client" action={<Tag waiting="us"/>}/>{listRows(clientItems.filter(i=>i.waiting==='us'))}</Card></div>
          <Card><SectionTitle title="From every part of the workspace" description="A single view of Projects, Finance, Hiring and Sales"/>
            <div className="module-summary">{['Projects','Finance','Hiring','Sales'].map(mod => { const matches=clientItems.filter(i=>i.module===mod); return <div className="module-summary-item" key={mod}><strong>{mod}</strong><span>{matches.length} record{matches.length!==1?'s':''}</span><div>{matches.length ? matches.map(i=><button key={i.id} onClick={()=>setActiveRecord(i)}>{i.title} <Tag waiting={i.waiting} status={i.status}/></button>) : <small>No records</small>}</div></div>; })}</div>
          </Card>
          <Card><SectionTitle title="Call talking points" description="Simple agenda based on this client's activity"/><div className="talking-points"><p>01 · Read back the latest client message and confirm priorities.</p><p>02 · Ask about items shown as waiting on client.</p><p>03 · Commit to owners and next steps for items waiting on us.</p><p>04 · Confirm your next follow-up date.</p></div></Card>
        </>}
        {page === 'Clients' && <><div className="eyebrow">RELATIONSHIPS</div><div className="hero-title"><div><h1>Clients<span className="purple">.</span></h1><p>Latest messages and everything you need before a call.</p></div></div><div className="client-grid">{clients.map(c=><Card key={c.id}><div className="client-id"><span className="client-avatar" style={{background:c.color}}>{c.initials}</span><div><h3>{c.name}</h3><small>{c.industry} · {c.contact}</small></div></div><p className="mini-label">LAST MESSAGE</p><p className="quote">{c.lastSaid}</p><small>{c.saidWhen}</small><div className="card-action">{role === 'All access' ? <Button variant="secondary" onClick={() => openClient(c.id)}>Before the call →</Button> : <Button variant="secondary" onClick={() => {setActiveRecord({title:c.name,status:'Client',clientId:c.id,detail:c.lastSaid});}}>View details →</Button>}</div></Card>)}</div></>}
        {records[page] && available.includes(page) && <><div className="eyebrow">YOUR WORKSPACE / {page.toUpperCase()}</div><div className="hero-title"><div><h1>{page}<span className="purple">.</span></h1><p>One familiar layout across every part of the studio.</p></div><span className="date-chip">{records[page].length} records</span></div><Card><SectionTitle title={`${page} overview`} description="Find what is moving and who needs to act next"/><div className="filterbar"><Input value={search} onChange={setSearch} placeholder={`Search ${page.toLowerCase()}...`}/><Tabs options={['All','Waiting on client','Waiting on us']} value={filter} onChange={setFilter}/></div>{listRows(visibleRows(records[page].map(i=>({...i,module:page}))))}</Card></>}
        {page === 'Design system' && <><div className="eyebrow">FOUNDATIONS & COMPONENTS</div><div className="hero-title"><div><h1>Design system<span className="purple">.</span></h1><p>A small set of rules and reusable pieces used throughout Orbit.</p></div><span className="date-chip">v1.0</span></div>
          <Card><SectionTitle title="01 · Colours" description="One visual language for all five tools"/><div className="swatches">{[['Brand purple','#6554DA'],['Canvas','#F7F8FC'],['Surface','#FFFFFF'],['Text','#1B2540'],['Waiting on client','#FFF0DC'],['Waiting on us','#E8F0FF'],['Success','#E3F8EE']].map(([name,color])=><div className="swatch" key={name}><div style={{background:color}}/><strong>{name}</strong><small>{color}</small></div>)}</div></Card>
          <Card><SectionTitle title="02 · Typography" description="One font stack, three useful levels"/><div className="type-demo"><h1>Heading · 36 / Bold</h1><h2>Section · 20 / Semibold</h2><p>Body · 14 / Regular</p><small>Caption · 12 / Medium</small></div></Card>
          <Card><SectionTitle title="03 · Spacing" description="4px base rhythm for predictable layouts"/><div className="spacing-demo">{[4,8,12,16,24,32].map(n=><div key={n}><span style={{width:n*3}}/>{n}px</div>)}</div></Card>
          <Card><SectionTitle title="04 · Core components" description="Eight reusable building blocks"/><div className="component-demo"><div><p className="mini-label">1 · BUTTON</p><Button onClick={()=>setActiveRecord({title:'Button',detail:'Primary action clicked'})}>Primary button</Button> <Button variant="secondary" onClick={()=>setActiveRecord({title:'Button',detail:'Secondary action clicked'})}>Secondary</Button></div><div><p className="mini-label">2 · INPUT</p><Input value={search} onChange={setSearch} placeholder="Type here..."/></div><div><p className="mini-label">3 · TABLE ROW</p><TableRow item={projects[0]} module="Projects" onOpen={()=>setActiveRecord(projects[0])}/></div><div><p className="mini-label">4 · STATUS TAG</p><Tag waiting="client"/> <Tag waiting="us"/> <Tag status="Done"/></div><div><p className="mini-label">5 · CARD</p><Card>Content inside a consistent card.</Card></div><div><p className="mini-label">6 · TABS</p><Tabs options={['All','Waiting on client','Waiting on us']} value={filter} onChange={setFilter}/></div><div><p className="mini-label">7 · EMPTY STATE</p><Empty text="Nothing to show right now."/></div><div><p className="mini-label">8 · ALERT</p><Alert>A clear notification with a next step.</Alert></div></div></Card>
        </>}
        <footer>Orbit workspace · Fictional sample data for the frontend assignment</footer>
      </div>
    </main>
    {activeRecord && <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setActiveRecord(null);}}><section className="dialog" role="dialog" aria-modal="true" aria-label="Record details"><button type="button" className="dialog-close" onClick={()=>setActiveRecord(null)} aria-label="Close">×</button><p className="mini-label">DETAILS</p><h2>{activeRecord.title}</h2>{activeRecord.clientId && <p>{clientName(activeRecord.clientId)}</p>}<div style={{margin:'24px 0'}}><Tag waiting={activeRecord.waiting} status={activeRecord.status}/></div><p>{activeRecord.detail || 'This is a preview of the selected record.'}</p><Button variant="secondary" onClick={()=>setActiveRecord(null)}>Close</Button></section></div>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
