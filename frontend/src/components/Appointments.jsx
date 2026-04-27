import React, { useEffect, useState, useCallback } from 'react';
import { getAppointments, cancelAppointment } from '../utils/api';
import { Card, CardHeader, CardBody, Button, Badge, Spinner, EmptyState, Alert, Select } from './UI';

export default function Appointments() {
  const [appts, setAppts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('');
  const [alert, setAlert]     = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    getAppointments(filter ? `?status=${filter}` : '')
      .then(setAppts)
      .finally(() => setLoading(false));
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await cancelAppointment(id);
      setAlert({ type: 'success', msg: 'Appointment cancelled.' });
      load();
    } catch (e) {
      setAlert({ type: 'error', msg: e.message });
    }
  };

  return (
    <div style={{ animation: 'fadeUp 0.3s ease' }}>
      <Card>
        <CardHeader
          title="Appointments"
          subtitle={`${appts.length} record${appts.length !== 1 ? 's' : ''} found`}
          action={
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Select value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 160, padding: '7px 10px', fontSize: '0.82rem' }}>
                <option value="">All Statuses</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </Select>
              <Button variant="ghost" size="sm" onClick={load}>↻ Refresh</Button>
            </div>
          }
        />
        <CardBody>
          {alert && <Alert type={alert.type} onClose={() => setAlert(null)}>{alert.msg}</Alert>}
          {loading ? <Spinner /> : appts.length === 0 ? (
            <EmptyState icon="📭" text="No appointments found." />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    {['Date', 'Time', 'Client', 'Service', 'Fee', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '10px 14px', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--ink-mute)', borderBottom: '2px solid var(--border)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {appts.map((a, i) => (
                    <tr key={a.id} style={{
                      background: i % 2 === 0 ? 'transparent' : 'var(--cream)',
                      transition: 'background var(--transition)'
                    }}>
                      <td style={{ padding: '11px 14px', fontWeight: 500 }}>{a.date}</td>
                      <td style={{ padding: '11px 14px', color: 'var(--teal)', fontWeight: 600 }}>{a.time}</td>
                      <td style={{ padding: '11px 14px' }}>{a.client?.name || '—'}</td>
                      <td style={{ padding: '11px 14px', color: 'var(--ink-soft)' }}>{a.service?.name || '—'}</td>
                      <td style={{ padding: '11px 14px', fontWeight: 600, color: 'var(--gold)' }}>₹{a.service?.fee || '—'}</td>
                      <td style={{ padding: '11px 14px' }}><Badge status={a.status} /></td>
                      <td style={{ padding: '11px 14px' }}>
                        {a.status !== 'cancelled' && (
                          <Button variant="danger" size="sm" onClick={() => handleCancel(a.id)}>Cancel</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
