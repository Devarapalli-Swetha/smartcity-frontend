import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppRuntimeContext';

export default function Sidebar({ links }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={{
      width: collapsed ? 68 : 248,
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #040f1c 0%, #020b14 100%)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0, top: 0, bottom: 0,
      zIndex: 100,
      transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: collapsed ? '1.25rem 1rem' : '1.25rem 1.25rem',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        gap: '0.75rem',
      }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: 'linear-gradient(135deg, var(--cyan), var(--green))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, flexShrink: 0,
              boxShadow: '0 0 18px rgba(0,212,255,0.45)',
            }}>🏙</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                Smart<span style={{ color: 'var(--cyan)' }}>City</span>
              </div>
              <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {user?.role === 'admin' ? 'Admin Portal' : 'Citizen Portal'}
              </div>
            </div>
          </div>
        )}
        {collapsed && <div style={{ fontSize: 20 }}>🏙</div>}
        <button onClick={() => setCollapsed(!collapsed)} style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
          borderRadius: 7,
          width: 28, height: 28,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, flexShrink: 0,
        }}>
          {collapsed ? '▶' : '◀'}
        </button>
      </div>

      {/* Nav Links */}
      <nav style={{ flex: 1, padding: '0.75rem 0.6rem', overflowY: 'auto' }}>
        {links.map((link, i) => {
          const active = location.pathname === link.path ||
            (link.path !== '/admin' && link.path !== '/dashboard' && location.pathname.startsWith(link.path));
          return (
            <button key={i} onClick={() => navigate(link.path)} title={collapsed ? link.label : ''} style={{
              width: '100%',
              padding: collapsed ? '0.7rem' : '0.7rem 0.9rem',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              gap: '0.75rem',
              background: active
                ? 'linear-gradient(90deg, rgba(0,212,255,0.14), rgba(0,212,255,0.05))'
                : 'transparent',
              color: active ? 'var(--cyan)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-main)',
              fontSize: '0.875rem',
              fontWeight: active ? 600 : 400,
              marginBottom: '0.2rem',
              textAlign: 'left',
              borderLeft: active ? '2px solid var(--cyan)' : '2px solid transparent',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
            onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text-primary)'; }}}
            onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}}>
              <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{link.icon}</span>
              {!collapsed && <span>{link.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: '0.75rem', borderTop: '1px solid var(--border)' }}>
        {!collapsed && (
          <div style={{
            padding: '0.75rem',
            borderRadius: 10,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border)',
            marginBottom: '0.6rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, flexShrink: 0,
              background: user?.role === 'admin'
                ? 'linear-gradient(135deg, #ffd60a, #ff6b35)'
                : 'linear-gradient(135deg, var(--cyan), var(--green))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.7rem', fontWeight: 700, color: '#000',
            }}>{user?.avatar}</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                <span style={{
                  display: 'inline-block', width: 5, height: 5, borderRadius: '50%',
                  background: 'var(--success)', marginRight: 4, verticalAlign: 'middle',
                  animation: 'pulse-ring 2s infinite',
                }} />
                {user?.role}
              </div>
            </div>
          </div>
        )}
        <button onClick={() => { logout(); navigate('/login'); }} style={{
          width: '100%',
          padding: collapsed ? '0.6rem' : '0.6rem 0.9rem',
          borderRadius: 9,
          background: 'rgba(255,59,92,0.08)',
          border: '1px solid rgba(255,59,92,0.2)',
          color: 'var(--red)',
          fontFamily: 'var(--font-main)',
          fontSize: '0.82rem',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'center',
          gap: '0.5rem',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,59,92,0.15)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,59,92,0.08)'; }}>
          <span>⏻</span>
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
