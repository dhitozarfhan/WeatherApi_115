import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Request interceptor for API Key or JWT
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    const apiKey = localStorage.getItem('apiKey');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    if (apiKey && config.url.includes('/weather')) {
        config.headers['x-api-key'] = apiKey;
    }

    return config;
});

export default api;
