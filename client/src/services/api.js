import axios from 'axios';

const API = axios.create({
  // Vite dev proxy maps /api -> http://localhost:5000
  baseURL: '/api'
});

// Attach JWT when present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;

