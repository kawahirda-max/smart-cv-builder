import axios from 'axios';

// ✅ FIXED: always ensure /api is included correctly
const BASE_URL = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api`
  : 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Attach admin token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers['x-admin-token'] = token;
  return config;
});

export default api;

// ─── Requests API ─────────────────────────────────────────────────────────────
export const requestsAPI = {
  create: (formData, lang) => api.post('/requests', { formData, lang }),
  getById: (id) => api.get(`/requests/${id}`),
};

// ─── Admin API ────────────────────────────────────────────────────────────────
export const adminAPI = {
  login: (username, password) => api.post('/admin/login', { username, password }),
  logout: () => api.post('/admin/logout'),
  getAll: () => api.get('/admin/requests'),
  updateStatus: (id, status) => api.patch(`/admin/requests/${id}/status`, { status }),
  saveCV: (id, cvResult, adminNotes) => api.patch(`/admin/requests/${id}/cv`, { cvResult, adminNotes }),
  delete: (id) => api.delete(`/admin/requests/${id}`),
  getStats: () => api.get('/admin/stats'),
};