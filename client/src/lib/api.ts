import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth API ─────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateMe: (data: { name?: string; avatar?: string }) =>
    api.put('/auth/me', data),
};

// ─── Resume API ───────────────────────────────────────────────────────────────
export const resumeAPI = {
  getAll: () => api.get('/resumes'),
  getOne: (id: string) => api.get(`/resumes/${id}`),
  create: (data: { title?: string; template?: string }) =>
    api.post('/resumes', data),
  update: (id: string, data: object) => api.put(`/resumes/${id}`, data),
  delete: (id: string) => api.delete(`/resumes/${id}`),
  saveVersion: (id: string, label?: string) =>
    api.post(`/resumes/${id}/save-version`, { label }),
  getVersions: (id: string) => api.get(`/resumes/${id}/versions`),
  share: (id: string) => api.post(`/resumes/${id}/share`),
  getPublic: (token: string) => api.get(`/resumes/public/${token}`),
};

// ─── AI API ───────────────────────────────────────────────────────────────────
export const aiAPI = {
  generateSummary: (data: object) => api.post('/ai/generate-summary', data),
  generateBullets: (data: object) => api.post('/ai/generate-bullets', data),
  generateCoverLetter: (data: object) =>
    api.post('/ai/generate-cover-letter', data),
  matchJobDescription: (data: object) =>
    api.post('/ai/match-job-description', data),
  suggestSkills: (data: object) => api.post('/ai/suggest-skills', data),
  improveText: (data: { text: string; type: string }) =>
    api.post('/ai/improve-text', data),
};

export default api;
