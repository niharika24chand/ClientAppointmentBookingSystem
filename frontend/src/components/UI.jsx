import React from 'react';

export function Card({ children, style, className = '' }) {
  return (
    <div className={`card ${className}`} style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-md)',
      border: '1px solid var(--border)',
      ...style
    }}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div style={{ padding: '24px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.25rem', color: 'var(--ink)', fontWeight: 400 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: '0.8rem', color: 'var(--ink-mute)', marginTop: 2 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function CardBody({ children, style }) {
  return <div style={{ padding: '20px 28px 28px', ...style }}>{children}</div>;
}

export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, type = 'button', style }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    border: 'none', borderRadius: 'var(--radius-sm)',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'var(--transition)',
    opacity: disabled ? 0.6 : 1,
    ...style
  };
  const sizes = {
    sm: { padding: '5px 12px', fontSize: '0.78rem' },
    md: { padding: '9px 20px', fontSize: '0.88rem' },
    lg: { padding: '12px 28px', fontSize: '0.95rem' },
  };
  const variants = {
    primary: { background: 'var(--teal)', color: '#fff' },
    secondary: { background: 'var(--cream-dark)', color: 'var(--ink)', border: '1px solid var(--border)' },
    danger:  { background: 'var(--rose)', color: '#fff' },
    ghost:   { background: 'transparent', color: 'var(--teal)', border: '1px solid var(--teal)' },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{ ...base, ...sizes[size], ...variants[variant] }}>
      {children}
    </button>
  );
}

export function Badge({ status }) {
  const map = {
    confirmed: { bg: 'var(--green-light)', color: 'var(--green)', label: 'Confirmed' },
    cancelled:  { bg: 'var(--rose-light)',  color: 'var(--rose)',  label: 'Cancelled'  },
    pending:    { bg: 'var(--gold-light)',   color: 'var(--gold)',  label: 'Pending'    },
  };
  const s = map[status] || map.pending;
  return (
    <span style={{
      display: 'inline-block', padding: '2px 10px', borderRadius: 20,
      fontSize: '0.73rem', fontWeight: 600, letterSpacing: '0.02em',
      background: s.bg, color: s.color
    }}>
      {s.label}
    </span>
  );
}

export function FormGroup({ label, children, error }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-soft)', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
        {label}
      </label>
      {children}
      {error && <span style={{ fontSize: '0.75rem', color: 'var(--rose)' }}>{error}</span>}
    </div>
  );
}

const inputStyle = {
  border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)',
  padding: '9px 12px', fontSize: '0.88rem', fontFamily: "'DM Sans', sans-serif",
  color: 'var(--ink)', background: 'var(--cream)',
  outline: 'none', transition: 'border-color var(--transition)',
  width: '100%',
};

export function Input({ ...props }) {
  return <input style={inputStyle} {...props} onFocus={e => e.target.style.borderColor = 'var(--teal)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />;
}

export function Select({ children, ...props }) {
  return <select style={{ ...inputStyle, cursor: 'pointer' }} {...props} onFocus={e => e.target.style.borderColor = 'var(--teal)'} onBlur={e => e.target.style.borderColor = 'var(--border)'}>{children}</select>;
}

export function Textarea({ ...props }) {
  return <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: 72 }} {...props} onFocus={e => e.target.style.borderColor = 'var(--teal)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />;
}

export function Alert({ type = 'success', children, onClose }) {
  const map = {
    success: { bg: 'var(--green-light)', color: 'var(--green)', icon: '✓' },
    error:   { bg: 'var(--rose-light)',  color: 'var(--rose)',  icon: '✕' },
  };
  const s = map[type];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 16px', borderRadius: 'var(--radius-sm)',
      background: s.bg, color: s.color,
      fontSize: '0.85rem', fontWeight: 500, marginBottom: 16,
      animation: 'fadeUp 0.2s ease',
    }}>
      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.icon}</span>
      <span style={{ flex: 1 }}>{children}</span>
      {onClose && <span onClick={onClose} style={{ cursor: 'pointer', opacity: 0.6, fontSize: '1rem' }}>×</span>}
    </div>
  );
}

export function Spinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 32 }}>
      <div style={{
        width: 28, height: 28, border: '3px solid var(--border)',
        borderTopColor: 'var(--teal)', borderRadius: '50%',
        animation: 'spin 0.7s linear infinite'
      }} />
    </div>
  );
}

export function EmptyState({ icon = '📋', text = 'No data found' }) {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--ink-mute)' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{icon}</div>
      <p style={{ fontSize: '0.88rem' }}>{text}</p>
    </div>
  );
}

export function Table({ columns, rows, renderRow }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col} style={{
                textAlign: 'left', padding: '10px 14px',
                fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.04em',
                textTransform: 'uppercase', color: 'var(--ink-mute)',
                borderBottom: '2px solid var(--border)',
                background: 'var(--cream)',
              }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => renderRow(row, i))}
        </tbody>
      </table>
    </div>
  );
}
