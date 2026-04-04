import axios from 'axios';

// ─── BASE URL (FIXED FINAL) ───────────────────────────────
const BASE_URL = process.env.REACT_APP_API_URL
  ? process.env.REACT_APP_API_URL
  : 'http://localhost:5000';

// مهم: نضيف /api مرة واحدة فقط
const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 15000,
});

// ─── REQUEST INTERCEPTOR ──────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');

  if (token) {
    config.headers['x-admin-token'] = token;
  }

  return config;
});

// ─── RESPONSE INTERCEPTOR ─────────────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('❌ API ERROR:', err?.response || err.message);

    if (err.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }

    return Promise.reject(err);
  }
);

export default api;

// ─── Requests API ─────────────────────────────────────────
export const requestsAPI = {
  create: (formData, lang) =>
    api.post('/requests', { formData, lang }),

  getById: (id) =>
    api.get(`/requests/${id}`),
};

// ─── Admin API ────────────────────────────────────────────
export const adminAPI = {
  login: (username, password) =>
    api.post('/admin/login', { username, password }),

  logout: () =>
    api.post('/admin/logout'),

  getAll: () =>
    api.get('/admin/requests'),

  updateStatus: (id, status) =>
    api.patch(`/admin/requests/${id}/status`, { status }),

  saveCV: (id, cvResult, adminNotes) =>
    api.patch(`/admin/requests/${id}/cv`, { cvResult, adminNotes }),

  delete: (id) =>
    api.delete(`/admin/requests/${id}`),

  getStats: () =>
    api.get('/admin/stats'),
};