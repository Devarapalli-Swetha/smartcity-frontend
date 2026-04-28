import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
const TOKEN_KEY = 'smartcity_token';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
    }
    return Promise.reject(error);
  },
);

export const tokenStorage = {
  get() {
    return localStorage.getItem(TOKEN_KEY);
  },
  set(token) {
    localStorage.setItem(TOKEN_KEY, token);
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
  },
};

export const authApi = {
  register(payload) {
    return api.post('/auth/register', payload);
  },
  login(payload) {
    return api.post('/auth/login', payload);
  },
  profile() {
    return api.get('/auth/profile');
  },
};

export const userApi = {
  getAll() {
    return api.get('/users');
  },
  getById(id) {
    return api.get(`/users/${id}`);
  },
  update(id, payload) {
    return api.put(`/users/${id}`, payload);
  },
};

export const itemApi = {
  getAll(params) {
    return api.get('/items', { params });
  },
  create(payload) {
    return api.post('/items', payload);
  },
  update(id, payload) {
    return api.put(`/items/${id}`, payload);
  },
  remove(id) {
    return api.delete(`/items/${id}`);
  },
  getCity() {
    return api.get('/items/city');
  },
  updateCity(payload) {
    return api.put('/items/city', payload);
  },
  getDashboardBundle() {
    return api.get('/items/dashboard');
  },
};

export default api;
