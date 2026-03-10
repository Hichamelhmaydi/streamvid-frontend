import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Une erreur est survenue';

    if (error.response?.status === 404) {
      toast.error('Ressource introuvable');
    } else if (error.response?.status === 409) {
      toast.error(message);
    } else if (error.response?.status >= 500) {
      toast.error('Erreur serveur, veuillez réessayer');
    } else if (!error.response) {
      toast.error('Impossible de contacter le serveur');
    }

    return Promise.reject(error);
  }
);

export default api;
