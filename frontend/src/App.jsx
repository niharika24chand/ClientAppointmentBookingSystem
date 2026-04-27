import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import BookAppointment from './components/BookAppointment';
import Appointments from './components/Appointments';
import Clients from './components/Clients';

const NAV = [
  { id: 'dashboard',    label: 'Dashboard',    icon: '◉' },
  { id: 'book',         label: 'Book',         icon: '+' },
  { id: 'appointments', label: 'Appointments', icon: '≡' },
  { id: 'clients',      label: 'Clients',      icon: '⊚' },
];

export default function App() {
  const [active, setActive] = useState('dashboard');

  const pages = {
    dashboard:    <Dashboard />,
    book:         <BookAppointment />,
    appointments: <Appointments />,
    clients:      <Clients />,
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        background: 'var(--ink)',
        color: '#fff',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 62,
        boxShadow: '0 2px 12px rgba(26,26,46,0.25)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '1.45rem',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            color: '#fff'
          }}>
            AppointEase
          </span>
          <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Clinic Manager
          </span>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: 4 }}>
          {NAV.map(n => (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              style={{
                padding: '7px 18px',
                border: 'none',
                borderRadius: 8,
                background: active === n.id ? 'var(--teal)' : 'transparent',
                color: active === n.id ? '#fff' : 'rgba(255,255,255,0.55)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.85rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 200ms',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
              onMouseEnter={e => { if (active !== n.id) e.target.style.color = '#fff'; }}
              onMouseLeave={e => { if (active !== n.id) e.target.style.color = 'rgba(255,255,255,0.55)'; }}
            >
              <span style={{ fontSize: '0.9rem' }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>

        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
          {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
        </div>
      </header>

      {/* Main */}
      <main style={{ flex: 1, maxWidth: 1200, width: '100%', margin: '0 auto', padding: '32px 40px' }}>
        {/* Page Title */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '1.8rem', fontWeight: 400,
            color: 'var(--ink)',
          }}>
            {NAV.find(n => n.id === active)?.label}
          </h1>
          <div style={{ width: 40, height: 3, background: 'var(--teal)', borderRadius: 2, marginTop: 6 }} />
        </div>

        {pages[active]}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center', padding: '16px 0',
        fontSize: '0.72rem', color: 'var(--ink-mute)',
        borderTop: '1px solid var(--border)',
        background: 'var(--white)'
      }}>
        AppointEase © {new Date().getFullYear()} — Built with React + Python Flask
      </footer>
    </div>
  );
}
