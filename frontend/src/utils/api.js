const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function api(method, path, body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Request failed');
  return data.data;
}

export const getStats       = ()           => api('GET',    '/stats');
export const getClients     = ()           => api('GET',    '/clients');
export const getClient      = (id)         => api('GET',    `/clients/${id}`);
export const createClient   = (body)       => api('POST',   '/clients', body);
export const deleteClient   = (id)         => api('DELETE', `/clients/${id}`);
export const updateClient   = (id, body)   => api('PUT',    `/clients/${id}`, body);

export const getServices    = ()           => api('GET',    '/services');

export const getAppointments = (params='') => api('GET',    `/appointments${params}`);
export const getAppointment  = (id)        => api('GET',    `/appointments/${id}`);
export const createAppointment = (body)    => api('POST',   '/appointments', body);
export const cancelAppointment = (id)      => api('DELETE', `/appointments/${id}`);
export const updateAppointment = (id,body) => api('PUT',    `/appointments/${id}`, body);
