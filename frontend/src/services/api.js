import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// This is an interceptor that will modify the request before reaching the server
// instead of adding the authorization token to every request manually
api.interceptors.request.use(config => {
  const accessToken = localStorage.getItem('accessToken');
  if (accessToken)
    config.headers.Authorization = `Bearer ${accessToken}`;

  return config;
});

// This interceptor is for responses coming from the server
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    if (response?.status === 401 || response?.status === 403) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      // This is done to take the user to the login component
      // unless they are in that component already, in which case skiprefresh flag will already be set
      if (!config.skipRefresh)
        window.location.href = '/';

    }

    return Promise.reject(error);
  }
);


export default api;