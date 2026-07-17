import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // send HttpOnly cookies
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear local user state if token expired
      localStorage.removeItem('egypt_user');
      if (window.location.pathname.startsWith('/admin') || window.location.pathname === '/profile') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authService = {
  register:       (data)       => api.post('/auth/register', data),
  login:          (data)       => api.post('/auth/login', data),
  logout:         ()           => api.post('/auth/logout'),
  getMe:          ()           => api.get('/auth/me'),
  updateProfile:  (data)       => api.put('/auth/me', data),
  changePassword: (data)       => api.put('/auth/change-password', data),
  // Admin
  getAllUsers:     (params)     => api.get('/auth/users', { params }),
  moderateUser:   (id, data)   => api.patch(`/auth/users/${id}`, data),
};

// ── Artifacts ────────────────────────────────────────────────────────────────
export const artifactService = {
  getAll:      (params)    => api.get('/artifacts', { params }),
  getById:     (id)        => api.get(`/artifacts/${id}`),
  getEras:     ()          => api.get('/artifacts/eras'),
  // Admin
  getAdminAll: (params)    => api.get('/artifacts/admin/all', { params }),
  create:      (data)      => api.post('/artifacts', data),
  update:      (id, data)  => api.put(`/artifacts/${id}`, data),
  delete:      (id)        => api.delete(`/artifacts/${id}`),
};

// ── Announcements ─────────────────────────────────────────────────────────────
export const announcementService = {
  getAll:      (params)   => api.get('/announcements', { params }),
  getById:     (id)       => api.get(`/announcements/${id}`),
  // Admin
  getAdminAll: (params)   => api.get('/announcements/admin/all', { params }),
  create:      (data)     => api.post('/announcements', data),
  update:      (id, data) => api.put(`/announcements/${id}`, data),
  delete:      (id)       => api.delete(`/announcements/${id}`),
};

// ── Feedback ──────────────────────────────────────────────────────────────────
export const feedbackService = {
  getAll:    (params)   => api.get('/feedback', { params }),
  getById:   (id)       => api.get(`/feedback/${id}`),
  create:    (data)     => api.post('/feedback', data),
  update:    (id, data) => api.put(`/feedback/${id}`, data),
  delete:    (id)       => api.delete(`/feedback/${id}`),
  // Admin
  getAdminAll: (params)   => api.get('/feedback/admin/all', { params }),
  moderate:    (id, data) => api.patch(`/feedback/${id}/moderate`, data),
};

// ── AI ────────────────────────────────────────────────────────────────────────
export const aiService = {
  chat:      (messages) => api.post('/ai/chat', { messages }),
  getStatus: ()         => api.get('/ai/status'),
};

export default api;
