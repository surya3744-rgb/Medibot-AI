import { apiClient, publicApiClient } from './client';

export const sendChatMessage = async (message) => {
  const client = window.localStorage.getItem('medibot-token') ? apiClient : publicApiClient;
  const { data } = await client.post('/chat', { message });
  return data.aiResponse;
};

export const getChatHistory = async () => {
  const { data } = await apiClient.get('/chat/history');
  return data.chats;
};
