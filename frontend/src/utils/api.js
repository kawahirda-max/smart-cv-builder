import axios from 'axios';

// ─── BASE URL (Production Safe) ───────────────────────────────
const getBaseURL = () => {
  const envUrl = process.env.REACT_APP_API_URL;

  if (envUrl) {
    // نشيل / في النهاية إذا موجودة
    const cleanUrl = envUrl.replace(/\/+$/, '');
    return `${cleanUrl}/api`;
  }

  return 'http://localhost:5000/api';
};

const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
});

// ─── REQUEST INTERCEPTOR ──────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');

    if (token) {
      config.headers['x-admin-token'] = token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ─── RESPONSE INTERCEPTOR (احترافي 🔥) ─────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('❌ API Error:', error?.response || error.message);

    // إذا Unauthorized → نعمل logout تلقائي
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }

    return Promise.reject(error);
  }
);

export default api;

// ─── Requests API ─────────────────────────────────────────────
export const requestsAPI = {
  create: (formData, lang) =>
    api.post('/requests', { formData, lang }),

  getById: (id) =>
    api.get(`/requests/${id}`),
};

// ─── Admin API ────────────────────────────────────────────────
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