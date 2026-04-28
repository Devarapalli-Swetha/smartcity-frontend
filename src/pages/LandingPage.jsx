import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppRuntimeContext';

const SERVICES = [
  { icon: '🚌', title: 'Public Transport', desc: 'Real-time bus & metro info across 47 routes' },
  { icon: '💧', title: 'Water & Utilities', desc: 'Supply schedules and disruption reports' },
  { icon: '⚡', title: 'Power Grid', desc: 'Live electricity status and outage alerts' },
  { icon: '🏥', title: 'Healthcare', desc: 'Hospitals, beds availability and emergency' },
  { icon: '🏫', title: 'Education', desc: 'Schools, admissions and academic info' },
  { icon: '🌳', title: 'Parks & Amenities', desc: 'Recreation spots and community spaces' },
];

const STATS = [
  { value: '10.4L+', label: 'Citizens Served', icon: '👥' },
  { value: '47', label: 'Bus Routes', icon: '🚌' },
  { value: '98', label: 'Services Online', icon: '✅' },
  { value: '99.7%', label: 'Uptime SLA', icon: '⚡' },
];

function TypewriterText({ texts }) {
  const [displayed, setDisplayed] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    const delay = deleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2000);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplayed(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setCharIdx(0);
          setTextIdx(i => (i + 1) % texts.length);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span style={{ color: 'var(--cyan)' }}>
      {displayed}
      <span style={{ animation: 'blink 1s infinite', color: 'var(--cyan)' }}>|</span>
    </span>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const { landingServices, landingStats } = useApp();
  const services = landingServices.length ? landingServices : SERVICES;
  const stats = landingStats.length ? landingStats : STATS;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      // Connect nearby particles
      particles.forEach((a, i) => particles.slice(i + 1).forEach(b => {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }));
      animId = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative', overflowX: 'hidden' }}>
      {/* Particle canvas */}
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

      {/* Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 3rem',
        background: 'rgba(2,11,20,0.88)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--cyan), var(--green))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: '0 0 20px rgba(0,212,255,0.4)',
          }}>🏙</div>
          <span style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '-0.03em' }}>
            Smart<span style={{ color: 'var(--cyan)' }}>City</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button onClick={() => document.getElementById('services-section').scrollIntoView({ behavior: 'smooth' })} style={{
            background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.875rem', padding: '0.5rem 0.75rem',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>Services</button>
          <button onClick={() => navigate('/login')} style={{
            padding: '0.55rem 1.4rem', borderRadius: 9,
            border: '1px solid rgba(0,212,255,0.35)',
            background: 'rgba(0,212,255,0.06)', color: 'var(--cyan)',
            fontSize: '0.875rem', fontWeight: 600,
          }}>Login</button>
          <button onClick={() => navigate('/login')} style={{
            padding: '0.55rem 1.4rem', borderRadius: 9,
            background: 'linear-gradient(135deg, var(--cyan), var(--green))',
            color: '#000', border: 'none',
            fontSize: '0.875rem', fontWeight: 700,
            boxShadow: '0 0 20px rgba(0,212,255,0.3)',
          }}>Get Started →</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '7rem 2rem 4rem',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ maxWidth: 820 }}>
          {/* Tag */}
          <div className="animate-in" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.35rem 1.1rem', borderRadius: 99,
            border: '1px solid rgba(0,212,255,0.25)',
            background: 'rgba(0,212,255,0.06)',
            marginBottom: '2rem',
            fontSize: '0.78rem', color: 'var(--cyan)',
            letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-ring 2s infinite' }} />
            Urban Intelligence Platform — Vijayawada
          </div>

          <h1 className="animate-in animate-in-delay-1" style={{
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: '-0.05em',
            marginBottom: '1.5rem',
          }}>
            <span style={{
              background: 'linear-gradient(180deg, #ffffff 30%, rgba(255,255,255,0.45))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>The City That</span>
            <br />
            <TypewriterText texts={['Thinks Smart', 'Connects You', 'Works For You', 'Moves Forward']} />
          </h1>

          <p className="animate-in animate-in-delay-2" style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7, maxWidth: 560, margin: '0 auto 2.5rem',
          }}>
            A unified digital platform for citizens and administrators to manage public services,
            report infrastructure issues, and navigate city information — all in real time.
          </p>

          <div className="animate-in animate-in-delay-3" style={{ display: 'flex', gap: '0.9rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <button onClick={() => navigate('/login')} style={{
              padding: '0.9rem 2.8rem', borderRadius: 12,
              background: 'linear-gradient(135deg, var(--cyan), var(--green))',
              color: '#000', border: 'none', fontWeight: 800, fontSize: '1rem',
              boxShadow: '0 0 40px rgba(0,212,255,0.35)',
              fontFamily: 'var(--font-main)',
            }}>Enter Platform →</button>
            <button onClick={() => document.getElementById('services-section').scrollIntoView({ behavior: 'smooth' })} style={{
              padding: '0.9rem 2.8rem', borderRadius: 12,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)', fontWeight: 600,
              fontFamily: 'var(--font-main)', fontSize: '1rem',
            }}>Explore Services</button>
          </div>

          {/* Demo creds */}
          <div className="animate-in animate-in-delay-4" style={{
            display: 'inline-flex', gap: '1.5rem',
            padding: '0.75rem 1.5rem', borderRadius: 12,
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            fontSize: '0.78rem', color: 'var(--text-muted)',
          }}>
            <span>🔑 <strong style={{ color: 'var(--yellow)' }}>Admin:</strong> admin@smartcity.in / admin123</span>
            <span style={{ borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>👤 <strong style={{ color: 'var(--green)' }}>User:</strong> user@smartcity.in / user123</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '3rem 3rem', position: 'relative', zIndex: 1 }}>
        <div style={{
          maxWidth: 900, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1px',
          background: 'var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden',
          border: '1px solid var(--border)',
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              padding: '2rem', textAlign: 'center', background: 'var(--bg-card)',
              transition: 'var(--transition)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-elevated)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{s.icon}</div>
              <div style={{ fontWeight: 900, fontSize: '2rem', color: 'var(--cyan)', letterSpacing: '-0.03em' }}>{s.value}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services-section" style={{ padding: '5rem 3rem', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--cyan)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.75rem', fontWeight: 600 }}>What We Offer</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.04em' }}>
              City Services at Your <span style={{ color: 'var(--cyan)' }}>Fingertips</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {services.map((s, i) => (
              <div key={i} style={{
                padding: '1.75rem', borderRadius: 'var(--radius-md)',
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                transition: 'var(--transition)', cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,255,0.35)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-cyan)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '1rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 3rem 8rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{
          maxWidth: 680, margin: '0 auto',
          padding: '3.5rem', borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(135deg, rgba(0,212,255,0.07), rgba(0,255,157,0.04))',
          border: '1px solid rgba(0,212,255,0.2)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.1), transparent 70%)' }} />
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '1rem' }}>
            Be Part of the Smart City
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.7 }}>
            Join citizens already using the platform to report issues, access services, and help build a better Vijayawada.
          </p>
          <button onClick={() => navigate('/login')} style={{
            padding: '1rem 3rem', borderRadius: 12,
            background: 'linear-gradient(135deg, var(--cyan), var(--green))',
            color: '#000', border: 'none', fontWeight: 800, fontSize: '1rem',
            fontFamily: 'var(--font-main)',
            boxShadow: '0 0 40px rgba(0,212,255,0.3)',
          }}>Login to Get Started</button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '1.5rem 3rem', borderTop: '1px solid var(--border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        color: 'var(--text-muted)', fontSize: '0.8rem', position: 'relative', zIndex: 1,
      }}>
        <span>© 2024 SmartCity Urban Intelligence Platform, Vijayawada</span>
        <span>Built with React + Vite · Review-1 Submission</span>
      </footer>
    </div>
  );
}
