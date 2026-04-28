import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { StatCard, Card, PageHeader, StatusBadge, PriorityBadge, Badge, Button, HealthBar, Modal, Input, Select, Textarea, Toast } from '../components/UI';
import { useApp } from '../context/AppRuntimeContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from 'recharts';

const ADMIN_LINKS = [
  { icon: '📊', label: 'Overview', path: '/admin' },
  { icon: '🏙', label: 'City Info', path: '/admin/city-info' },
  { icon: '⚙️', label: 'Services', path: '/admin/services' },
  { icon: '🔧', label: 'Infrastructure', path: '/admin/infrastructure' },
  { icon: '🚨', label: 'Issue Management', path: '/admin/issues' },
  { icon: '💬', label: 'Feedback', path: '/admin/feedback' },
  { icon: '📈', label: 'Analytics', path: '/admin/analytics' },
];

const TOOLTIP_STYLE = { background: '#071528', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10, fontSize: 12 };

// ─── Overview ────────────────────────────────────────────────────────────────
function Overview() {
  const { issues, feedback, services, cityData, analytics } = useApp();
  const open = issues.filter(i => i.status === 'Open').length;
  const inProg = issues.filter(i => i.status === 'In Progress').length;
  const resolved = issues.filter(i => i.status === 'Resolved').length;
  const weeklyData = analytics.weekly;
  const pieData = analytics.categories;

  return (
    <div>
      <PageHeader title="Admin Overview" subtitle={`City of ${cityData.name} · ${new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}`} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <StatCard icon="🚨" label="Total Issues" value={issues.length} color="var(--cyan)" delay={1} />
        <StatCard icon="🔴" label="Open" value={open} color="var(--red)" delay={2} />
        <StatCard icon="🟡" label="In Progress" value={inProg} color="var(--yellow)" delay={3} />
        <StatCard icon="✅" label="Resolved" value={resolved} color="var(--success)" delay={4} />
        <StatCard icon="💬" label="Feedback" value={feedback.length} color="var(--purple)" delay={1} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
        <Card>
          <div style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Weekly Issues Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: '#2d5570', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#2d5570', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar dataKey="reported" fill="var(--cyan)" radius={[4, 4, 0, 0]} name="Reported" />
              <Bar dataKey="resolved" fill="var(--green)" radius={[4, 4, 0, 0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '1.25rem', marginTop: '0.75rem' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}>● Reported</span>
            <span style={{ fontSize: '0.72rem', color: 'var(--green)' }}>● Resolved</span>
          </div>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem' }}>Issue Categories</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', marginTop: '0.5rem' }}>
            {pieData.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem' }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                <span style={{ color: 'var(--text-secondary)' }}>{d.name}</span>
                <span style={{ marginLeft: 'auto', fontWeight: 700 }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Recent Issues</div>
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {issues.slice(0, 4).map(issue => (
            <div key={issue.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0.75rem 1rem', borderRadius: 9, background: 'var(--bg-elevated)',
              flexWrap: 'wrap', gap: '0.5rem',
            }}>
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.15rem' }}>{issue.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{issue.category} · {issue.reporter} · {issue.date}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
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

// ─── City Info ────────────────────────────────────────────────────────────────
function CityInfo() {
  const { cityData, updateCityData } = useApp();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ ...cityData });
  const [toast, setToast] = useState(false);

  const save = async () => {
    await updateCityData(draft);
    setEditing(false);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const Field = ({ label, field, multi = false }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</label>
      {editing
        ? multi
          ? <textarea value={draft[field]} onChange={e => setDraft({ ...draft, [field]: e.target.value })} rows={4} style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: 9, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.875rem', resize: 'vertical' }} />
          : <input value={draft[field]} onChange={e => setDraft({ ...draft, [field]: e.target.value })} style={{ width: '100%', padding: '0.65rem 0.9rem', borderRadius: 9, background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.875rem' }} />
        : <div style={{ fontSize: '0.95rem', fontWeight: 500, color: field === 'name' ? 'var(--cyan)' : 'var(--text-primary)' }}>{cityData[field]}</div>
      }
    </div>
  );

  const StatItem = ({ label, field, unit = '', icon }) => (
    <div style={{ padding: '1rem', borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
      <div style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>{icon}</div>
      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>{label}</div>
      {editing
        ? <input value={draft[field]} onChange={e => setDraft({ ...draft, [field]: isNaN(e.target.value) ? e.target.value : Number(e.target.value) })} style={{ width: '100%', background: 'none', border: 'none', color: 'var(--cyan)', fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: '1.2rem', padding: 0 }} />
        : <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--cyan)' }}>{cityData[field]}{unit}</div>
      }
    </div>
  );

  return (
    <div>
      <PageHeader title="City Information" subtitle="Manage and update essential city details"
        action={
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {editing && <Button variant="ghost" onClick={() => { setDraft({ ...cityData }); setEditing(false); }}>Cancel</Button>}
            <Button onClick={editing ? save : () => setEditing(true)}>{editing ? '✓ Save Changes' : '✏️ Edit Info'}</Button>
          </div>
        }
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <Card>
          <div style={{ fontWeight: 700, color: 'var(--cyan)', marginBottom: '1.25rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Basic Details</div>
          {[['City Name', 'name'], ['State', 'state'], ['Country', 'country'], ['Population', 'population'], ['Area', 'area'], ['Density', 'density'], ['Mayor', 'mayor'], ['Commissioner', 'commissioner'], ['Established', 'established']].map(([l, f]) => (
            <Field key={f} label={l} field={f} />
          ))}
        </Card>
        <div>
          <Card style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontWeight: 700, color: 'var(--cyan)', marginBottom: '1.25rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>City Overview</div>
            <Field label="Overview Text" field="overview" multi />
          </Card>
          <Card>
            <div style={{ fontWeight: 700, color: 'var(--cyan)', marginBottom: '1.25rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Key Statistics</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <StatItem label="Water Coverage" field="waterCoverage" unit="%" icon="💧" />
              <StatItem label="Road Network" field="roadNetwork" unit=" km" icon="🛣" />
              <StatItem label="Hospitals" field="hospitals" icon="🏥" />
              <StatItem label="Schools" field="schools" icon="🏫" />
              <StatItem label="Parks" field="parks" icon="🌳" />
              <StatItem label="Bus Routes" field="busRoutes" icon="🚌" />
            </div>
          </Card>
        </div>
      </div>
      <Toast message="City information saved successfully!" type="success" visible={toast} />
    </div>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────
function Services() {
  const { services, updateService } = useApp();
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState({ visible: false, msg: '' });

  const showToast = (msg) => { setToast({ visible: true, msg }); setTimeout(() => setToast({ visible: false, msg: '' }), 3000); };

  return (
    <div>
      <PageHeader title="Public Services" subtitle="Manage all city service listings and contacts" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {services.map(s => (
          <Card key={s.id} style={{ position: 'relative', transition: 'var(--transition)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.dept}</div>
                </div>
              </div>
              <StatusBadge status={s.status} />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.9rem' }}>{s.desc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.9rem' }}>
              <div style={{ padding: '0.5rem 0.7rem', borderRadius: 7, background: 'var(--bg-elevated)' }}>
                <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>Contact</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--cyan)' }}>{s.contact}</div>
              </div>
              <div style={{ padding: '0.5rem 0.7rem', borderRadius: 7, background: 'var(--bg-elevated)' }}>
                <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>Hours</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{s.hours}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button size="sm" variant="ghost" onClick={() => setSelected({ ...s })} style={{ flex: 1 }}>Edit</Button>
              <Button size="sm" variant={s.status === 'Active' ? 'danger' : 'ghost'}
                onClick={async () => { await updateService(s.id, { status: s.status === 'Active' ? 'Inactive' : 'Active' }); showToast('Service status updated'); }}
                style={{ flex: 1 }}>
                {s.status === 'Active' ? 'Deactivate' : 'Activate'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Edit Service">
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input label="Service Name" value={selected.name} onChange={e => setSelected({ ...selected, name: e.target.value })} />
            <Input label="Department" value={selected.dept} onChange={e => setSelected({ ...selected, dept: e.target.value })} />
            <Input label="Contact Number" value={selected.contact} onChange={e => setSelected({ ...selected, contact: e.target.value })} />
            <Input label="Working Hours" value={selected.hours} onChange={e => setSelected({ ...selected, hours: e.target.value })} />
            <Textarea label="Description" value={selected.desc} onChange={e => setSelected({ ...selected, desc: e.target.value })} rows={3} />
            <Button onClick={async () => { await updateService(selected.id, selected); setSelected(null); showToast('Service updated!'); }}>Save Changes</Button>
          </div>
        )}
      </Modal>
      <Toast message={toast.msg} type="success" visible={toast.visible} />
    </div>
  );
}

// ─── Infrastructure ──────────────────────────────────────────────────────────
function Infrastructure() {
  const { infrastructure } = useApp();
  const infraData = infrastructure.length ? infrastructure : [
    { name: 'Bridges & Flyovers', count: 12, status: 'Operational', health: 87, icon: '🌉', lastInspected: '2024-01-15' },
    { name: 'Water Treatment Plants', count: 4, status: 'Operational', health: 92, icon: '💧', lastInspected: '2024-02-01' },
    { name: 'Power Substations', count: 18, status: 'Operational', health: 95, icon: '⚡', lastInspected: '2024-01-28' },
    { name: 'Sewage Treatment', count: 6, status: 'Maintenance', health: 71, icon: '🔧', lastInspected: '2024-01-10' },
    { name: 'Traffic Signals', count: 143, status: 'Operational', health: 88, icon: '🚦', lastInspected: '2024-02-10' },
    { name: 'Street Lights', count: 24000, status: 'Partial Issue', health: 76, icon: '💡', lastInspected: '2024-02-05' },
    { name: 'Public WiFi Nodes', count: 89, status: 'Operational', health: 83, icon: '📶', lastInspected: '2024-02-08' },
    { name: 'CCTV Cameras', count: 520, status: 'Operational', health: 91, icon: '📷', lastInspected: '2024-02-12' },
    { name: 'Drainage Network', count: 1, status: 'Operational', health: 79, icon: '🌊', lastInspected: '2024-01-20' },
  ];

  return (
    <div>
      <PageHeader title="Infrastructure Monitor" subtitle="Real-time status of city infrastructure components" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {infraData.map((item, i) => (
          <Card key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.count.toLocaleString()} units</div>
                </div>
              </div>
              <StatusBadge status={item.status} />
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.75rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Health Score</span>
              </div>
              <HealthBar value={item.health} />
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.6rem' }}>
              Last inspected: {item.lastInspected}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Issue Management ─────────────────────────────────────────────────────────
function IssueManagement() {
  const { issues, updateIssue, deleteIssue } = useApp();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState({ visible: false, msg: '' });
  const showToast = (msg) => { setToast({ visible: true, msg }); setTimeout(() => setToast({ visible: false, msg: '' }), 3000); };

  const statusOpts = ['All', 'Open', 'In Progress', 'Resolved'];
  const filtered = issues.filter(i =>
    (filter === 'All' || i.status === filter) &&
    (i.title.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <PageHeader title="Issue Management" subtitle={`${issues.length} total issues reported`} />

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <input placeholder="🔍  Search issues..." value={search} onChange={e => setSearch(e.target.value)} style={{
          flex: 1, minWidth: 200, padding: '0.65rem 1rem', borderRadius: 10,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.875rem',
        }} />
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {statusOpts.map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '0.6rem 1rem', borderRadius: 9,
              border: filter === s ? '1px solid var(--cyan)' : '1px solid var(--border)',
              background: filter === s ? 'rgba(0,212,255,0.1)' : 'var(--bg-card)',
              color: filter === s ? 'var(--cyan)' : 'var(--text-secondary)',
              fontSize: '0.8rem', fontFamily: 'var(--font-main)', fontWeight: filter === s ? 600 : 400,
            }}>{s} {s === 'All' ? `(${issues.length})` : `(${issues.filter(i => i.status === s).length})`}</button>
          ))}
        </div>
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
              {['Issue', 'Category', 'Priority', 'Reporter', 'Date', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '0.9rem 1rem', textAlign: 'left', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.09em', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(issue => (
              <tr key={issue.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.015)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '0.9rem 1rem', maxWidth: 220 }}>
                  <div style={{ fontWeight: 500, fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{issue.title}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{issue.location}</div>
                </td>
                <td style={{ padding: '0.9rem 1rem' }}><Badge>{issue.category}</Badge></td>
                <td style={{ padding: '0.9rem 1rem' }}><PriorityBadge priority={issue.priority} /></td>
                <td style={{ padding: '0.9rem 1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{issue.reporter}</td>
                <td style={{ padding: '0.9rem 1rem', fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{issue.date}</td>
                <td style={{ padding: '0.9rem 1rem' }}>
                  <select value={issue.status} onChange={async e => { await updateIssue(issue.id, { status: e.target.value }); showToast('Status updated'); }} style={{
                    background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)',
                    borderRadius: 7, padding: '0.3rem 0.5rem', fontSize: '0.78rem', cursor: 'pointer', fontFamily: 'var(--font-main)',
                  }}>
                    <option>Open</option><option>In Progress</option><option>Resolved</option>
                  </select>
                </td>
                <td style={{ padding: '0.9rem 1rem' }}>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <Button size="sm" variant="ghost" onClick={() => setSelected(issue)}>View</Button>
                    <Button size="sm" variant="danger" onClick={async () => { await deleteIssue(issue.id); showToast('Issue deleted'); }}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>No issues found matching your criteria</div>
        )}
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Issue Details">
        {selected && (
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '1rem' }}>{selected.title}</h3>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <Badge>{selected.category}</Badge>
              <PriorityBadge priority={selected.priority} />
              <StatusBadge status={selected.status} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
              {[['Reporter', selected.reporter], ['Location', selected.location], ['Date', selected.date]].map(([l, v]) => (
                <div key={l} style={{ padding: '0.75rem', borderRadius: 9, background: 'var(--bg-elevated)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>{l}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: '0.9rem', borderRadius: 9, background: 'var(--bg-elevated)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {selected.description || 'No additional description provided.'}
            </div>
          </div>
        )}
      </Modal>
      <Toast message={toast.msg} type="success" visible={toast.visible} />
    </div>
  );
}

// ─── Feedback ────────────────────────────────────────────────────────────────
function FeedbackList() {
  const { feedback } = useApp();
  const avg = (feedback.reduce((a, f) => a + f.rating, 0) / feedback.length).toFixed(1);

  return (
    <div>
      <PageHeader title="Citizen Feedback" subtitle="Reviews and ratings submitted by citizens" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <StatCard icon="⭐" label="Avg Rating" value={avg} color="var(--yellow)" />
        <StatCard icon="💬" label="Total Reviews" value={feedback.length} color="var(--cyan)" />
        <StatCard icon="😊" label="Positive (4-5★)" value={feedback.filter(f => f.rating >= 4).length} color="var(--success)" />
        <StatCard icon="😐" label="Needs Work (1-3★)" value={feedback.filter(f => f.rating < 4).length} color="var(--red)" />
      </div>
      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {feedback.map(fb => (
          <Card key={fb.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', align: 'center', gap: '0.6rem' }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 8, flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--cyan), var(--green))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 700, color: '#000',
                }}>{fb.user.split(' ').map(n => n[0]).join('')}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{fb.user}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{fb.date}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Badge color="var(--purple)">{fb.category}</Badge>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ color: s <= fb.rating ? 'var(--yellow)' : 'var(--text-muted)', fontSize: '0.85rem' }}>★</span>)}
                </div>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, fontStyle: 'italic' }}>"{fb.text}"</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Analytics ───────────────────────────────────────────────────────────────
function Analytics() {
  const { analytics } = useApp();
  const monthlyData = analytics.monthly;
  const serviceUptime = analytics.uptime;
  const radarData = analytics.radar;

  return (
    <div>
      <PageHeader title="City Analytics" subtitle="Performance metrics and trend analysis" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
        <Card>
          <div style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Issues vs Resolved (6 months)</div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="gIssues" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--cyan)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--cyan)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--green)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--green)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#2d5570', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#2d5570', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="issues" stroke="var(--cyan)" fill="url(#gIssues)" strokeWidth={2} name="Reported" />
              <Area type="monotone" dataKey="resolved" stroke="var(--green)" fill="url(#gResolved)" strokeWidth={2} name="Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>City Performance Radar</div>
          <ResponsiveContainer width="100%" height={210}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#2d5570', fontSize: 10 }} />
              <Radar dataKey="A" stroke="var(--cyan)" fill="rgba(0,212,255,0.15)" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: '1.25rem', fontSize: '0.9rem' }}>Service Uptime (%) — Last 30 Days</div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={serviceUptime} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="service" tick={{ fill: '#2d5570', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[90, 100]} tick={{ fill: '#2d5570', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="uptime" radius={[6, 6, 0, 0]} name="Uptime %">
              {serviceUptime.map((_, i) => (
                <Cell key={i} fill={`rgba(0,212,255,${0.4 + i * 0.1})`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

// ─── Layout ────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar links={ADMIN_LINKS} />
      <main style={{
        marginLeft: 248, flex: 1, padding: '2rem',
        background: 'var(--bg-secondary)',
        minHeight: '100vh',
        transition: 'margin-left 0.3s',
      }}>
        <Routes>
          <Route index element={<Overview />} />
          <Route path="city-info" element={<CityInfo />} />
          <Route path="services" element={<Services />} />
          <Route path="infrastructure" element={<Infrastructure />} />
          <Route path="issues" element={<IssueManagement />} />
          <Route path="feedback" element={<FeedbackList />} />
          <Route path="analytics" element={<Analytics />} />
        </Routes>
      </main>
    </div>
  );
}
