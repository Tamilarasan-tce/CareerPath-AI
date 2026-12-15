import axios from 'axios';

const deployedApiUrl = 'https://careerpath-ai-qc2k.onrender.com/api';
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const api = axios.create({
  baseURL: configuredApiUrl || (import.meta.env.PROD ? deployedApiUrl : 'http://localhost:5000/api')
});
api.interceptors.request.use(config => {
  const token = localStorage.getItem('careerpath_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(r => r, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem('careerpath_token');
  }
  if (!error.response && error.request) {
    error.message = 'Cannot reach the CareerPath API. Check that the backend is running and that VITE_API_URL points to its /api address.';
  }
  return Promise.reject(error);
});
export default api;
