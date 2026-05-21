import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
});

export const publicApiClient = axios.create({
  baseURL,
  withCredentials: false,
});

apiClient.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('medibot-token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
