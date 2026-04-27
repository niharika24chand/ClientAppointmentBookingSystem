import React, { useEffect, useState } from 'react';
import { getStats, getAppointments } from '../utils/api';
import { Card, CardHeader, CardBody, Spinner, EmptyState, Badge } from './UI';

function StatCard({ label, value, icon, accent }) {
  return (
    <Card style={{ textAlign: 'center', padding: '28px 20px' }}>
      <div style={{ fontSize: '2rem', marginBottom: 6 }}>{icon}</div>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2.2rem', fontWeight: 400, color: accent || 'var(--teal)', lineHeight: 1 }}>
        {value ?? '—'}
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--ink-mute)', marginTop: 6, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [today, setToday] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    Promise.all([
      getStats(),
      getAppointments(`?date=${todayStr}&status=confirmed`)
    ]).then(([s, t]) => {
      setStats(s);
      setToday(t);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Appointments" value={stats?.total} icon="📅" />
        <StatCard label="Confirmed" value={stats?.confirmed} icon="✅" accent="var(--green)" />
        <StatCard label="Cancelled" value={stats?.cancelled} icon="❌" accent="var(--rose)" />
        <StatCard label="Clients" value={stats?.totalClients} icon="👥" accent="var(--gold)" />
      </div>

      {/* Today's Appointments */}
      <Card>
        <CardHeader
          title="Today's Schedule"
          subtitle={new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        />
        <CardBody>
          {!today || today.length === 0 ? (
            <EmptyState icon="☀️" text="No appointments scheduled for today." />
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr>
                  {['Time', 'Client', 'Service', 'Fee', 'Notes', 'Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '8px 14px', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--ink-mute)', borderBottom: '2px solid var(--border)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {today.map((a, i) => (
                  <tr key={a.id} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--cream)' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 600, color: 'var(--teal)' }}>{a.time}</td>
                    <td style={{ padding: '10px 14px' }}>{a.client?.name || '—'}</td>
                    <td style={{ padding: '10px 14px' }}>{a.service?.name || '—'}</td>
                    <td style={{ padding: '10px 14px', color: 'var(--gold)', fontWeight: 600 }}>₹{a.service?.fee || '—'}</td>
                    <td style={{ padding: '10px 14px', color: 'var(--ink-soft)' }}>{a.notes || '—'}</td>
                    <td style={{ padding: '10px 14px' }}><Badge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
