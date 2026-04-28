import React from 'react';

export function StatCard({ icon, label, value, color = 'var(--cyan)', trend, delay = 0 }) {
  return (
    <div className={`animate-in animate-in-delay-${delay}`} style={{
      padding: '1.4rem 1.5rem',
      borderRadius: 'var(--radius-md)',
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'var(--transition)',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-cyan)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 80, height: 80,
        background: `radial-gradient(circle at top right, ${color}18, transparent 70%)`,
        borderRadius: '0 var(--radius-md) 0 80px',
      }} />
      <div style={{ fontSize: '1.6rem', marginBottom: '0.7rem' }}>{icon}</div>
      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.35rem' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-main)', fontSize: '1.9rem', fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
      {trend && (
        <div style={{ fontSize: '0.72rem', color: trend > 0 ? 'var(--success)' : 'var(--danger)', marginTop: '0.4rem' }}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last week
        </div>
      )}
    </div>
  );
}

export function Badge({ children, color = 'var(--cyan)' }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '0.2rem 0.65rem',
      borderRadius: 99,
      fontSize: '0.7rem',
      fontWeight: 600,
      letterSpacing: '0.03em',
      background: `${color}18`,
      color,
      border: `1px solid ${color}30`,
    }}>{children}</span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    'Open':        { color: 'var(--red)',     label: 'Open' },
    'In Progress': { color: 'var(--yellow)',  label: 'In Progress' },
    'Resolved':    { color: 'var(--success)', label: 'Resolved' },
    'Active':      { color: 'var(--success)', label: 'Active' },
    'Inactive':    { color: 'var(--red)',     label: 'Inactive' },
    'Maintenance': { color: 'var(--yellow)',  label: 'Maintenance' },
  };
  const { color, label } = map[status] || { color: 'var(--text-muted)', label: status };
  return <Badge color={color}><span style={{ width: 5, height: 5, borderRadius: '50%', background: color, display: 'inline-block', marginRight: 5 }} />{label}</Badge>;
}

export function PriorityBadge({ priority }) {
  const map = {
    'Critical': 'var(--red)',
    'High':     'var(--orange)',
    'Medium':   'var(--cyan)',
    'Low':      'var(--text-secondary)',
  };
  return <Badge color={map[priority] || 'var(--text-muted)'}>{priority}</Badge>;
}

export function Card({ children, style = {}, className = '' }) {
  return (
    <div className={className} style={{
      padding: '1.5rem',
      borderRadius: 'var(--radius-md)',
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      ...style,
    }}>
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="animate-in" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: '1.75rem',
      flexWrap: 'wrap',
      gap: '1rem',
    }}>
      <div>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>{title}</h1>
        {subtitle && <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', fontSize: '0.875rem' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Input({ label, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>{label}</label>}
      <input {...props} style={{
        width: '100%', padding: '0.7rem 0.95rem',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
        fontSize: '0.9rem',
        ...props.style,
      }} />
    </div>
  );
}

export function Select({ label, options, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>{label}</label>}
      <select {...props} style={{
        width: '100%', padding: '0.7rem 0.95rem',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
        fontSize: '0.9rem',
        cursor: 'pointer',
        ...props.style,
      }}>
        {options.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </div>
  );
}

export function Textarea({ label, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>{label}</label>}
      <textarea {...props} style={{
        width: '100%', padding: '0.7rem 0.95rem',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
        fontSize: '0.9rem',
        resize: 'vertical',
        ...props.style,
      }} />
    </div>
  );
}

export function Button({ children, variant = 'primary', size = 'md', style = {}, ...props }) {
  const variants = {
    primary: { background: 'linear-gradient(135deg, var(--cyan), var(--green))', color: '#000', border: 'none' },
    danger:  { background: 'rgba(255,59,92,0.1)', color: 'var(--red)', border: '1px solid rgba(255,59,92,0.3)' },
    ghost:   { background: 'rgba(255,255,255,0.04)', color: 'var(--text-primary)', border: '1px solid var(--border)' },
    outline: { background: 'transparent', color: 'var(--cyan)', border: '1px solid rgba(0,212,255,0.4)' },
  };
  const sizes = {
    sm: { padding: '0.4rem 0.9rem', fontSize: '0.8rem' },
    md: { padding: '0.65rem 1.3rem', fontSize: '0.875rem' },
    lg: { padding: '0.85rem 2rem', fontSize: '1rem' },
  };
  return (
    <button {...props} style={{
      borderRadius: 'var(--radius-sm)',
      fontWeight: 600,
      display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
      ...variants[variant],
      ...sizes[size],
      ...style,
    }}
    onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
    onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}>
      {children}
    </button>
  );
}

export function HealthBar({ value, max = 100 }) {
  const pct = Math.min(100, (value / max) * 100);
  const color = pct >= 85 ? 'var(--success)' : pct >= 65 ? 'var(--yellow)' : 'var(--red)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
      <div style={{ flex: 1, height: 6, borderRadius: 99, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 99, transition: 'width 1s ease' }} />
      </div>
      <span style={{ fontSize: '0.75rem', color, fontWeight: 600, minWidth: 36 }}>{value}%</span>
    </div>
  );
}

export function StarRating({ value, onChange, readonly = false }) {
  return (
    <div style={{ display: 'flex', gap: '0.25rem' }}>
      {[1,2,3,4,5].map(s => (
        <button key={s} type="button" onClick={() => !readonly && onChange?.(s)} style={{
          background: 'none', border: 'none',
          fontSize: '1.3rem',
          color: s <= value ? 'var(--yellow)' : 'var(--text-muted)',
          cursor: readonly ? 'default' : 'pointer',
          transition: 'transform 0.15s',
          padding: '0.1rem',
        }}
        onMouseEnter={e => { if (!readonly) e.currentTarget.style.transform = 'scale(1.25)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>★</button>
      ))}
    </div>
  );
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        width: '100%', maxWidth: 540,
        maxHeight: '90vh', overflowY: 'auto',
        animation: 'fadeInUp 0.3s ease',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.2rem' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Toast({ message, type = 'success', visible }) {
  if (!visible) return null;
  const colors = { success: 'var(--success)', error: 'var(--danger)', info: 'var(--cyan)' };
  return (
    <div style={{
      position: 'fixed', bottom: '2rem', right: '2rem',
      padding: '0.9rem 1.4rem',
      borderRadius: 'var(--radius-md)',
      background: 'var(--bg-elevated)',
      border: `1px solid ${colors[type]}40`,
      color: colors[type],
      fontSize: '0.875rem', fontWeight: 500,
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      zIndex: 2000,
      animation: 'fadeInUp 0.3s ease',
      display: 'flex', alignItems: 'center', gap: '0.5rem',
    }}>
      {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'} {message}
    </div>
  );
}
