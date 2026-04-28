import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Card, PageHeader, StatusBadge, PriorityBadge, Badge, Button, StarRating, Toast, StatCard } from '../components/UI';
import { useApp } from '../context/AppRuntimeContext';

const USER_LINKS = [
  { icon: '🏠', label: 'Home', path: '/dashboard' },
  { icon: '🔍', label: 'City Services', path: '/dashboard/services' },
  { icon: '🗺', label: 'City Info', path: '/dashboard/city-info' },
  { icon: '🚨', label: 'Report Issue', path: '/dashboard/report' },
  { icon: '📋', label: 'My Issues', path: '/dashboard/my-issues' },
  { icon: '💬', label: 'Feedback', path: '/dashboard/feedback' },
  { icon: '📞', label: 'Emergency', path: '/dashboard/emergency' },
];

// ─── Home ────────────────────────────────────────────────────────────────────
function UserHome() {
  const { user, issues, cityData, alerts: dashboardAlerts } = useApp();
  const navigate = useNavigate();
  const open = issues.filter(i => i.status === 'Open').length;

  const alerts = dashboardAlerts.length ? dashboardAlerts : [
    { type: 'warning', text: '⚠️ Scheduled water maintenance: Sector 7 — Feb 28, 10AM–2PM' },
    { type: 'info', text: 'ℹ️ New bus route 42A operational from March 1. Check City Services for details.' },
    { type: 'success', text: '✅ Your reported issue #3 (Pothole near City Mall) has been Resolved!' },
  ];

  const quickLinks = [
    { icon: '🚨', label: 'Report Issue', sub: 'Submit a problem report', path: '/dashboard/report', color: 'var(--red)' },
    { icon: '💬', label: 'Give Feedback', sub: 'Rate city services', path: '/dashboard/feedback', color: 'var(--green)' },
    { icon: '🔍', label: 'Find Services', sub: 'Search city services', path: '/dashboard/services', color: 'var(--cyan)' },
    { icon: '📞', label: 'Emergency', sub: 'Quick contacts', path: '/dashboard/emergency', color: 'var(--yellow)' },
  ];

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0]} 👋`}
        subtitle={`City of ${cityData.name} — Citizen Portal`}
      />

      {/* Alerts */}
      <div style={{ marginBottom: '1.5rem', display: 'grid', gap: '0.6rem' }}>
        {alerts.map((a, i) => (
          <div key={i} style={{
            padding: '0.8rem 1.1rem', borderRadius: 10, fontSize: '0.875rem',
            background: a.type === 'warning' ? 'rgba(255,214,10,0.06)' : a.type === 'success' ? 'rgba(0,255,157,0.06)' : 'rgba(0,212,255,0.06)',
            border: `1px solid ${a.type === 'warning' ? 'rgba(255,214,10,0.2)' : a.type === 'success' ? 'rgba(0,255,157,0.2)' : 'rgba(0,212,255,0.2)'}`,
            color: a.type === 'warning' ? 'var(--yellow)' : a.type === 'success' ? 'var(--success)' : 'var(--cyan)',
          }}>{a.text}</div>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.9rem', marginBottom: '1.5rem' }}>
        <StatCard icon="🏥" label="Hospitals" value={cityData.hospitals} delay={1} />
        <StatCard icon="🚌" label="Bus Routes" value={cityData.busRoutes} color="var(--green)" delay={2} />
        <StatCard icon="🌳" label="Parks" value={cityData.parks} color="var(--yellow)" delay={3} />
        <StatCard icon="🚨" label="Open Issues" value={open} color="var(--red)" delay={4} />
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {quickLinks.map((q, i) => (
          <button key={i} onClick={() => navigate(q.path)} style={{
            padding: '1.5rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)',
            border: '1px solid var(--border)', textAlign: 'left',
            cursor: 'pointer', color: 'var(--text-primary)',
            transition: 'var(--transition)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = q.color; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${q.color}20`; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{q.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{q.label}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{q.sub}</div>
          </button>
        ))}
      </div>

      {/* Recent issues */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.1rem' }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Recent Issues in Your City</div>
          <button onClick={() => navigate('/dashboard/my-issues')} style={{ background: 'none', border: 'none', color: 'var(--cyan)', fontSize: '0.8rem', cursor: 'pointer' }}>View All →</button>
        </div>
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {issues.slice(0, 4).map(issue => (
            <div key={issue.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.75rem 0.9rem', borderRadius: 9, background: 'var(--bg-elevated)',
              flexWrap: 'wrap', gap: '0.5rem',
            }}>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{issue.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{issue.category} · {issue.date}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <PriorityBadge priority={issue.priority} />
                <StatusBadge status={issue.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── City Services ────────────────────────────────────────────────────────────
function CityServices() {
  const { services } = useApp();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');

  const cats = ['All', ...new Set(services.map(s => s.category))];
  const filtered = services.filter(s =>
    (catFilter === 'All' || s.category === catFilter) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) ||
     s.desc.toLowerCase().includes(search.toLowerCase()) ||
     s.dept.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <PageHeader title="City Services Directory" subtitle="Search and access all public services in Vijayawada" />
      <div style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <span style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>🔍</span>
          <input placeholder="Search services, departments, keywords..." value={search} onChange={e => setSearch(e.target.value)} style={{
            width: '100%', padding: '0.7rem 1rem 0.7rem 2.4rem', borderRadius: 10,
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.875rem',
          }} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {cats.map(c => (
          <button key={c} onClick={() => setCatFilter(c)} style={{
            padding: '0.4rem 0.9rem', borderRadius: 99, fontSize: '0.78rem',
            border: catFilter === c ? '1px solid var(--cyan)' : '1px solid var(--border)',
            background: catFilter === c ? 'rgba(0,212,255,0.1)' : 'transparent',
            color: catFilter === c ? 'var(--cyan)' : 'var(--text-secondary)',
            fontFamily: 'var(--font-main)', fontWeight: catFilter === c ? 600 : 400,
          }}>{c}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {filtered.map(s => (
          <Card key={s.id} style={{ transition: 'var(--transition)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '2rem' }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{s.dept}</div>
              </div>
              <Badge color="var(--purple)">{s.category}</Badge>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.9rem' }}>{s.desc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div style={{ padding: '0.5rem 0.7rem', borderRadius: 7, background: 'var(--bg-elevated)' }}>
                <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>📞 Helpline</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--cyan)' }}>{s.helpline}</div>
              </div>
              <div style={{ padding: '0.5rem 0.7rem', borderRadius: 7, background: 'var(--bg-elevated)' }}>
                <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>🕐 Hours</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{s.hours}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>No services found matching "{search}"</div>
      )}
    </div>
  );
}

// ─── City Info (Read-only for users) ─────────────────────────────────────────
function CityInfoUser() {
  const { cityData } = useApp();
  return (
    <div>
      <PageHeader title="City Information" subtitle={`Essential details about ${cityData.name}`} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <Card>
          <div style={{ fontWeight: 700, color: 'var(--cyan)', marginBottom: '1.25rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>About the City</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{cityData.overview}</div>
          {[['City Name', 'name'], ['State', 'state'], ['Population', 'population'], ['Area', 'area'], ['Mayor', 'mayor'], ['Established', 'established']].map(([l, f]) => (
            <div key={f} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{l}</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{cityData[f]}</span>
            </div>
          ))}
        </Card>
        <div>
          <Card style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontWeight: 700, color: 'var(--cyan)', marginBottom: '1.25rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Key Statistics</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {[['💧 Water Coverage', `${cityData.waterCoverage}%`], ['🛣 Roads', `${cityData.roadNetwork} km`], ['🏥 Hospitals', cityData.hospitals], ['🏫 Schools', cityData.schools], ['🌳 Parks', cityData.parks], ['🚌 Bus Routes', cityData.busRoutes]].map(([l, v]) => (
                <div key={l} style={{ padding: '0.85rem', borderRadius: 9, background: 'var(--bg-elevated)', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>{l}</div>
                  <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--cyan)' }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <div style={{ fontWeight: 700, color: 'var(--cyan)', marginBottom: '1rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Contact</div>
            {[['STD Code', cityData.stdCode], ['PIN Code', cityData.pincode], ['Municipal Corp', 'VMC - 0866-2423500']].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{l}</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--cyan)' }}>{v}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── Report Issue ─────────────────────────────────────────────────────────────
function ReportIssue() {
  const { user, addIssue } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', category: 'Infrastructure', priority: 'Medium', location: '', description: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 800));
      await addIssue({ ...form, reporter: user?.name });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit the issue right now.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(0,255,157,0.12)', border: '1px solid var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', marginBottom: '1.5rem', animation: 'pulse-ring 2s infinite' }}>✅</div>
      <h2 style={{ fontWeight: 900, fontSize: '1.8rem', color: 'var(--success)', marginBottom: '0.75rem' }}>Issue Submitted!</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: 400, lineHeight: 1.6 }}>Your report has been received by the city administration and will be reviewed shortly. You'll be notified of status updates.</p>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <Button onClick={() => navigate('/dashboard/my-issues')}>View My Issues</Button>
        <Button variant="ghost" onClick={() => setSubmitted(false)}>Report Another</Button>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader title="Report an Issue" subtitle="Submit a report about any public service or infrastructure problem" />
      <div style={{ maxWidth: 640 }}>
        <Card>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Issue Title *</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Brief description of the problem" required style={{ width: '100%', padding: '0.7rem 0.95rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.9rem' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Category *</label>
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ width: '100%', padding: '0.7rem 0.95rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.9rem', cursor: 'pointer' }}>
                  {['Infrastructure', 'Public Services', 'Amenities', 'Sanitation', 'Transport', 'Environment'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Priority *</label>
                <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} style={{ width: '100%', padding: '0.7rem 0.95rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.9rem', cursor: 'pointer' }}>
                  {['Low', 'Medium', 'High', 'Critical'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Location *</label>
              <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Street name, area, or landmark" required style={{ width: '100%', padding: '0.7rem 0.95rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.9rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Detailed Description *</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue in detail — what, when, how it's affecting you..." required rows={5} style={{ width: '100%', padding: '0.7rem 0.95rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.9rem', resize: 'vertical' }} />
            </div>
            {error && (
              <div style={{ padding: '0.75rem 1rem', borderRadius: 9, background: 'rgba(255,59,92,0.08)', border: '1px solid rgba(255,59,92,0.25)', color: 'var(--red)', fontSize: '0.82rem' }}>
                {error}
              </div>
            )}
            <button type="submit" disabled={loading} style={{
              padding: '0.85rem', borderRadius: 10,
              background: loading ? 'rgba(255,59,92,0.2)' : 'linear-gradient(135deg, var(--red), var(--orange))',
              color: '#fff', border: 'none', fontWeight: 700, fontFamily: 'var(--font-main)', fontSize: '0.95rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}>
              {loading ? <>
                <span style={{ width: 16, height: 16, border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                Submitting...
              </> : '🚨 Submit Report'}
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}

// ─── My Issues ────────────────────────────────────────────────────────────────
function MyIssues() {
  const { issues } = useApp();
  const [filter, setFilter] = useState('All');
  const opts = ['All', 'Open', 'In Progress', 'Resolved'];

  const filtered = issues.filter(i => filter === 'All' || i.status === filter);

  return (
    <div>
      <PageHeader title="Issue Tracker" subtitle="Track the status of all reported city issues" />
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {opts.map(o => (
          <button key={o} onClick={() => setFilter(o)} style={{
            padding: '0.45rem 1rem', borderRadius: 99, fontSize: '0.8rem', fontFamily: 'var(--font-main)',
            border: filter === o ? '1px solid var(--cyan)' : '1px solid var(--border)',
            background: filter === o ? 'rgba(0,212,255,0.1)' : 'transparent',
            color: filter === o ? 'var(--cyan)' : 'var(--text-secondary)',
            fontWeight: filter === o ? 600 : 400,
          }}>{o} ({o === 'All' ? issues.length : issues.filter(i => i.status === o).length})</button>
        ))}
      </div>
      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {filtered.map(issue => (
          <Card key={issue.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.4rem' }}>{issue.title}</h3>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>📁 {issue.category}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>📍 {issue.location}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>👤 {issue.reporter}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>📅 {issue.date}</span>
                </div>
                {issue.description && <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{issue.description}</p>}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                <PriorityBadge priority={issue.priority} />
                <StatusBadge status={issue.status} />
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>No issues found</div>
        )}
      </div>
    </div>
  );
}

// ─── Feedback ────────────────────────────────────────────────────────────────
function Feedback() {
  const { user, feedback, addFeedback } = useApp();
  const [form, setForm] = useState({ category: 'Public Services', rating: 4, text: '' });
  const [toast, setToast] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await addFeedback({ ...form, user: user?.name });
      setForm({ category: 'Public Services', rating: 4, text: '' });
      setToast(true);
      setTimeout(() => setToast(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit feedback right now.');
    }
  };

  return (
    <div>
      <PageHeader title="Citizen Feedback" subtitle="Share your experience with city services and amenities" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '1.5rem', alignItems: 'start' }}>
        <Card>
          <div style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '0.95rem' }}>Submit Feedback</div>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ width: '100%', padding: '0.7rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)' }}>
                {['Public Services', 'Transport', 'Amenities', 'Infrastructure', 'Healthcare', 'Education', 'Sanitation'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Your Rating</label>
              <StarRating value={form.rating} onChange={r => setForm({ ...form, rating: r })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>Your Feedback *</label>
              <textarea value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} placeholder="Share your experience with this service..." required rows={5} style={{ width: '100%', padding: '0.7rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', resize: 'vertical' }} />
            </div>
            {error && (
              <div style={{ padding: '0.75rem 1rem', borderRadius: 9, background: 'rgba(255,59,92,0.08)', border: '1px solid rgba(255,59,92,0.25)', color: 'var(--red)', fontSize: '0.82rem' }}>
                {error}
              </div>
            )}
            <Button type="submit" style={{ width: '100%', justifyContent: 'center' }}>Submit Feedback →</Button>
          </form>
        </Card>

        <div>
          <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem' }}>Community Feedback</div>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {feedback.map(fb => (
              <Card key={fb.id} style={{ padding: '1.1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, var(--cyan), var(--green))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700, color: '#000', flexShrink: 0 }}>
                      {fb.user.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{fb.user}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <Badge color="var(--purple)">{fb.category}</Badge>
                    <StarRating value={fb.rating} readonly />
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>"{fb.text}"</p>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{fb.date}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Toast message="Feedback submitted successfully! Thank you." type="success" visible={toast} />
    </div>
  );
}

// ─── Emergency ────────────────────────────────────────────────────────────────
function Emergency() {
  const { emergencyContacts } = useApp();
  const contacts = emergencyContacts.length ? emergencyContacts : [
    { icon: '🚔', name: 'Police', number: '100', color: '#3742fa', desc: 'Law enforcement & crime reporting' },
    { icon: '🚒', name: 'Fire & Rescue', number: '101', color: '#ff4757', desc: 'Fire emergency and rescue operations' },
    { icon: '🚑', name: 'Ambulance', number: '108', color: '#2ed573', desc: 'Medical emergency response' },
    { icon: '📞', name: 'All Emergencies', number: '112', color: '#ffd60a', desc: 'Single emergency number' },
    { icon: '💧', name: 'Water Emergency', number: '0866-2570200', color: '#1e90ff', desc: 'Water supply disruptions & leaks' },
    { icon: '⚡', name: 'Power Emergency', number: '1912', color: '#eccc68', desc: 'Electrical faults & outages' },
    { icon: '🤒', name: 'Health Helpline', number: '104', color: '#ff6b81', desc: 'Medical advice and information' },
    { icon: '👦', name: 'Child Helpline', number: '1098', color: '#a29bfe', desc: 'Child protection & welfare' },
    { icon: '👩', name: "Women's Helpline", number: '181', color: '#fd79a8', desc: "Women's safety and support" },
    { icon: '🌊', name: 'Disaster Mgmt', number: '1077', color: '#00cec9', desc: 'Flood and natural disasters' },
  ];

  return (
    <div>
      <PageHeader title="Emergency Contacts" subtitle="Quick access to all emergency services in Vijayawada" />
      <div style={{
        padding: '0.9rem 1.2rem', borderRadius: 10, marginBottom: '1.5rem',
        background: 'rgba(255,59,92,0.08)', border: '1px solid rgba(255,59,92,0.25)',
        color: 'var(--red)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <span style={{ fontSize: '1.2rem' }}>⚠️</span>
        <span>In a life-threatening emergency, call <strong>112</strong> immediately. This page is for quick reference only.</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1rem' }}>
        {contacts.map((c, i) => (
          <div key={i} style={{
            padding: '1.5rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)',
            border: `1px solid ${c.color}22`,
            transition: 'var(--transition)', cursor: 'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = `${c.color}55`; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${c.color}15`; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.color}22`; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>{c.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{c.name}</div>
            <div style={{ fontWeight: 900, fontSize: '1.6rem', color: c.color, fontFamily: 'var(--font-mono)', letterSpacing: '-0.02em', marginBottom: '0.4rem', lineHeight: 1 }}>{c.number}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Layout ────────────────────────────────────────────────────────────────
export default function UserDashboard() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar links={USER_LINKS} />
      <main style={{
        marginLeft: 248, flex: 1, padding: '2rem',
        background: 'var(--bg-secondary)',
        minHeight: '100vh',
        transition: 'margin-left 0.3s',
      }}>
        <Routes>
          <Route index element={<UserHome />} />
          <Route path="services" element={<CityServices />} />
          <Route path="city-info" element={<CityInfoUser />} />
          <Route path="report" element={<ReportIssue />} />
          <Route path="my-issues" element={<MyIssues />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="emergency" element={<Emergency />} />
        </Routes>
      </main>
    </div>
  );
}
