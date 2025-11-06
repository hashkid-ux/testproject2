const axios = require('axios');

const API_URL = 'https://api.example.com/auth';

const authInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let accessToken = null;
let refreshToken = null;

authInstance.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

authInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshResponse = await refreshAccessToken();
        accessToken = refreshResponse.data.accessToken;
        refreshToken = refreshResponse.data.refreshToken;
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return authInstance(originalRequest);
      } catch (refreshError) {
        console.error('Failed to refresh token:', refreshError);
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

const refreshAccessToken = async () => {
  return authInstance.post('/refresh', { refreshToken }, {
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
};

const login = async (credentials) => {
  const response = await authInstance.post('/login', credentials);
  accessToken = response.data.accessToken;
  refreshToken = response.data.refreshToken;
  return response.data;
};

const logout = async () => {
  const response = await authInstance.post('/logout', {}, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  accessToken = null;
  refreshToken = null;
  return response.data;
};

const register = async (userData) => {
  const response = await authInstance.post('/register', userData);
  return response.data;
};

const updateUser = async (userId, userData) => {
  const response = await authInstance.put(`/users/${userId}`, userData, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return response.data;
};

const deleteUser = async (userId) => {
  const response = await authInstance.delete(`/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return response.data;
};

const getUser = async (userId) => {
  const response = await authInstance.get(`/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return response.data;
};

module.exports = {
  login,
  logout,
  register,
  updateUser,
  deleteUser,
  getUser,
};