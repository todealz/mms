import axios from 'axios';

let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
if (baseUrl && !baseUrl.startsWith('http')) {
    baseUrl = `https://${baseUrl}`;
}

const API_URL = baseUrl;

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for auth (disabled but ready)
api.interceptors.request.use(
    (config) => {
        // ============================================
        // AUTH DISABLED - No token handling needed
        // ============================================
        // Uncomment when auth is enabled:
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle common errors
        if (error.response?.status === 401) {
            // Auth disabled - this shouldn't happen
            console.warn('Received 401 but auth is disabled');
        }
        return Promise.reject(error);
    }
);

export default api;
