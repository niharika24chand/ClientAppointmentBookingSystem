import React, { useEffect, useState, useCallback } from 'react';
import { getClients, createClient, deleteClient } from '../utils/api';
import { Card, CardHeader, CardBody, FormGroup, Input, Button, Alert, Spinner, EmptyState } from './UI';

export default function Clients() {
  const [clients, setClients]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [form, setForm]         = useState({ name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert]       = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    getClients().then(setClients).finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.phone) {
      setAlert({ type: 'error', msg: 'All fields are required.' });
      return;
    }
    setSubmitting(true);
    try {
      await createClient(form);
      setAlert({ type: 'success', msg: `${form.name} registered successfully!` });
      setForm({ name: '', email: '', phone: '' });
      load();
    } catch (e) {
      setAlert({ type: 'error', msg: e.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove ${name} from the system?`)) return;
    try {
      await deleteClient(id);
      setAlert({ type: 'success', msg: `${name} removed.` });
      load();
    } catch (e) {
      setAlert({ type: 'error', msg: e.message });
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 20, alignItems: 'start', animation: 'fadeUp 0.3s ease' }}>
      {/* Register Form */}
      <Card>
        <CardHeader title="Register Client" />
        <CardBody>
          {alert && <Alert type={alert.type} onClose={() => setAlert(null)}>{alert.msg}</Alert>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <FormGroup label="Full Name *">
              <Input placeholder="e.g. Priya Kapoor" value={form.name} onChange={e => set('name', e.target.value)} />
            </FormGroup>
            <FormGroup label="Email *">
              <Input type="email" placeholder="email@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
            </FormGroup>
            <FormGroup label="Phone *">
              <Input placeholder="10-digit mobile" value={form.phone} onChange={e => set('phone', e.target.value)} />
            </FormGroup>
            <Button onClick={handleRegister} disabled={submitting} size="lg" style={{ width: '100%', justifyContent: 'center' }}>
              {submitting ? 'Registering…' : '+ Add Client'}
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Client Directory */}
      <Card>
        <CardHeader title="Client Directory" subtitle={`${clients.length} registered client${clients.length !== 1 ? 's' : ''}`} />
        <CardBody>
          {loading ? <Spinner /> : clients.length === 0 ? (
            <EmptyState icon="👤" text="No clients registered yet." />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    {['Name', 'Email', 'Phone', ''].map((h, i) => (
                      <th key={i} style={{ textAlign: 'left', padding: '10px 14px', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--ink-mute)', borderBottom: '2px solid var(--border)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c, i) => (
                    <tr key={c.id} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--cream)' }}>
                      <td style={{ padding: '10px 14px', fontWeight: 500 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 30, height: 30, borderRadius: '50%',
                            background: 'var(--teal-light)', color: 'var(--teal)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.8rem', fontWeight: 700, flexShrink: 0
                          }}>
                            {c.name.charAt(0).toUpperCase()}
                          </div>
                          {c.name}
                        </div>
                      </td>
                      <td style={{ padding: '10px 14px', color: 'var(--ink-soft)' }}>{c.email}</td>
                      <td style={{ padding: '10px 14px', fontFamily: 'monospace', fontSize: '0.82rem' }}>{c.phone}</td>
                      <td style={{ padding: '10px 14px' }}>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(c.id, c.name)} style={{ color: 'var(--rose)', borderColor: 'var(--rose)' }}>
                          Remove
                        </Button>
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
