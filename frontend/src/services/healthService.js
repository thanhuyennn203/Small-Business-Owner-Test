import api from './api';

export async function checkHealth() {
  const res = await api.get('/health');
  return res.data; // { status: 'ok' }
}
