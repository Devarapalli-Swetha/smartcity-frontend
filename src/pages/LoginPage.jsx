import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppRuntimeContext';

export default function LoginPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await new Promise(r => setTimeout(r, 700));
      const role = await login(email, password, fullName.trim());
      if (role === 'admin') navigate('/admin');
      else if (role === 'user') navigate('/dashboard');
      else setError('Invalid credentials. Use the demo accounts below.');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Use the demo accounts below.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (e, p) => { setEmail(e); setPassword(p); };

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: 10,
    background: 'var(--bg-elevated)', border: '1px solid var(--border)',
    color: 'var(--text-primary)', fontFamily: 'var(--font-main)', fontSize: '0.9rem',
    outline: 'none', transition: 'border-color 0.2s',
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg-primary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '25%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.5, pointerEvents: 'none' }} />

      <div className="animate-in" style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, margin: '0 auto 1rem', background: 'linear-gradient(135deg, var(--cyan), var(--green))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}>🏙</div>
          <h1 style={{ fontWeight: 900, fontSize: '1.8rem', letterSpacing: '-0.04em' }}>Smart<span style={{ color: 'var(--cyan)' }}>City</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.4rem', fontSize: '0.875rem' }}>Urban Intelligence Platform</p>
        </div>

        <div style={{ padding: '2.25rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
          <h2 style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: '1.75rem' }}>Sign In to Your Account</h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

            {/* Full Name Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{ ...inputStyle, paddingRight: '3rem' }}
                  onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ padding: '0.75rem 1rem', borderRadius: 9, background: 'rgba(255,59,92,0.08)', border: '1px solid rgba(255,59,92,0.25)', color: 'var(--red)', fontSize: '0.82rem' }}>
                ⚠ {error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              padding: '0.85rem', borderRadius: 10,
              background: loading ? 'rgba(0,212,255,0.2)' : 'linear-gradient(135deg, var(--cyan), var(--green))',
              color: loading ? 'var(--cyan)' : '#000',
              border: 'none', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'var(--font-main)',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            }}>
              {loading ? (
                <>
                  <span style={{ width: 16, height: 16, border: '2px solid var(--cyan)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                  Authenticating...
                </>
              ) : 'Sign In →'}
            </button>
          </form>

          {/* Demo accounts */}
          <div style={{ marginTop: '1.5rem', padding: '1rem', borderRadius: 10, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.3rem', textAlign: 'center' }}>Demo Credentials</p>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '0.7rem' }}>
              Enter your name above, then click a role below
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button type="button" onClick={() => fillDemo('admin@smartcity.in', 'admin123')} style={{ flex: 1, padding: '0.6rem 0.75rem', borderRadius: 9, border: '1px solid rgba(255,214,10,0.3)', background: 'rgba(255,214,10,0.08)', color: 'var(--yellow)', fontFamily: 'var(--font-main)', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}>
                🔑 Admin Login
              </button>
              <button type="button" onClick={() => fillDemo('user@smartcity.in', 'user123')} style={{ flex: 1, padding: '0.6rem 0.75rem', borderRadius: 9, border: '1px solid rgba(0,255,157,0.3)', background: 'rgba(0,255,157,0.08)', color: 'var(--green)', fontFamily: 'var(--font-main)', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}>
                👤 User Login
              </button>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer' }}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
