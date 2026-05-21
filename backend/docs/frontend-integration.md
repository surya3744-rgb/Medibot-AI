# Frontend Integration Snippets

Install Axios in the existing Vite app:

```bash
npm install axios
```

Create `src/api/client.js`:

```js
import axios from 'axios';

export const publicApiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: false,
});

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('medibot-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

Create `src/api/auth.js`:

```js
import { apiClient } from './client';

export const loginUser = async (credentials) => {
  const { data } = await apiClient.post('/auth/login', credentials);
  localStorage.setItem('medibot-token', data.token);
  localStorage.setItem('medibot-user', JSON.stringify(data.user));
  return data;
};

export const logoutUser = async () => {
  await apiClient.post('/auth/logout');
  localStorage.removeItem('medibot-token');
  localStorage.removeItem('medibot-user');
};
```

Create `src/api/chat.js`:

```js
import { publicApiClient } from './client';

export const sendChatMessage = async (message) => {
  const { data } = await publicApiClient.post('/chat', { message });
  return data.aiResponse;
};
```

Add `.env` in the Vite app root:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Use a protected route check wherever your app handles navigation:

```js
export const isAuthenticated = () => Boolean(localStorage.getItem('medibot-token'));
```
