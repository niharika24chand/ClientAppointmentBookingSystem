import React, { useEffect, useState } from 'react';
import { getClients, getServices, createAppointment } from '../utils/api';
import { Card, CardHeader, CardBody, FormGroup, Input, Select, Textarea, Button, Alert, Spinner } from './UI';

export default function BookAppointment() {
  const [clients, setClients]   = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm]         = useState({ clientId: '', serviceId: '', date: '', time: '', notes: '' });
  const [loading, setLoading]   = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert]       = useState(null);

  useEffect(() => {
    Promise.all([getClients(), getServices()])
      .then(([c, s]) => { setClients(c); setServices(s); })
      .finally(() => setLoading(false));
  }, []);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const today = new Date().toISOString().slice(0, 10);

  const handleSubmit = async () => {
    if (!form.clientId || !form.serviceId || !form.date || !form.time) {
      setAlert({ type: 'error', msg: 'Please fill all required fields.' });
      return;
    }
    setSubmitting(true);
    try {
      await createAppointment(form);
      setAlert({ type: 'success', msg: 'Appointment booked successfully!' });
      setForm({ clientId: '', serviceId: '', date: '', time: '', notes: '' });
    } catch (e) {
      setAlert({ type: 'error', msg: e.message });
    } finally {
      setSubmitting(false);
    }
  };

  const selectedService = services.find(s => s.id === form.serviceId);

  if (loading) return <Spinner />;

  return (
    <div style={{ maxWidth: 640, animation: 'fadeUp 0.3s ease' }}>
      <Card>
        <CardHeader title="Book New Appointment" subtitle="Schedule a client consultation or service" />
        <CardBody>
          {alert && <Alert type={alert.type} onClose={() => setAlert(null)}>{alert.msg}</Alert>}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <FormGroup label="Client *">
              <Select value={form.clientId} onChange={e => set('clientId', e.target.value)}>
                <option value="">— Select Client —</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
            </FormGroup>

            <FormGroup label="Service *">
              <Select value={form.serviceId} onChange={e => set('serviceId', e.target.value)}>
                <option value="">— Select Service —</option>
                {services.map(s => <option key={s.id} value={s.id}>{s.name} (₹{s.fee}, {s.duration} min)</option>)}
              </Select>
            </FormGroup>

            <FormGroup label="Date *">
              <Input type="date" value={form.date} min={today} onChange={e => set('date', e.target.value)} />
            </FormGroup>

            <FormGroup label="Time *">
              <Input type="time" value={form.time} onChange={e => set('time', e.target.value)} />
            </FormGroup>

            <div style={{ gridColumn: '1 / -1' }}>
              <FormGroup label="Notes (optional)">
                <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Any special instructions..." />
              </FormGroup>
            </div>
          </div>

          {selectedService && (
            <div style={{
              marginTop: 18, padding: '12px 16px',
              background: 'var(--teal-light)', borderRadius: 'var(--radius-sm)',
              fontSize: '0.83rem', color: 'var(--teal-dark)',
              display: 'flex', gap: 24
            }}>
              <span>⏱ Duration: <strong>{selectedService.duration} min</strong></span>
              <span>💰 Fee: <strong>₹{selectedService.fee}</strong></span>
            </div>
          )}

          <div style={{ marginTop: 24 }}>
            <Button onClick={handleSubmit} disabled={submitting} size="lg">
              {submitting ? 'Booking…' : '✓ Confirm Booking'}
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
