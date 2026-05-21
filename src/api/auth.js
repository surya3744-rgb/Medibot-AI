import { apiClient } from './client';

export const registerUser = async (payload) => {
  const { data } = await apiClient.post('/auth/register', payload);
  window.localStorage.setItem('medibot-token', data.token);
  window.localStorage.setItem('medibot-user', JSON.stringify(data.user));
  return data;
};

export const loginUser = async (credentials) => {
  const { data } = await apiClient.post('/auth/login', credentials);
  window.localStorage.setItem('medibot-token', data.token);
  window.localStorage.setItem('medibot-user', JSON.stringify(data.user));
  return data;
};

export const logoutUser = async () => {
  await apiClient.post('/auth/logout');
  window.localStorage.removeItem('medibot-token');
  window.localStorage.removeItem('medibot-user');
};

export const isAuthenticated = () => Boolean(window.localStorage.getItem('medibot-token'));
