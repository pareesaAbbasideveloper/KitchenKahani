import axios from 'axios';
import { tokenStorage } from '../utils/tokenStorage';

const API_BASE = '/api/v1';

export async function loginApi(role, { email, password }) {
  await new Promise((r) => setTimeout(r, 200));
  if (typeof password !== 'string' || password.length < 4) {
    const err = new Error('Password too short');
    err.status = 400;
    throw err;
  }
  const user = { id: 'u1', email, name: email && email.includes('@') ? email.split('@')[0] : email, role };
  const accessToken = 'demo-token-' + Math.random().toString(36).slice(2, 9);
  return { accessToken, user };
}

export function createApiClient() {
  const instance = axios.create({ baseURL: API_BASE });
  instance.interceptors.request.use((config) => {
    const t = tokenStorage.get();
    if (t) config.headers = { ...(config.headers || {}), Authorization: `Bearer ${t}` };
    return config;
  });
  return instance;
}