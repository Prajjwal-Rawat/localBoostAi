import api from './api';

export async function signup(data) {
  const response = await api.post('/auth/signup', data);
  return response.data;
}

export async function login(data) {
  const response = await api.post('/auth/login', data);
  return response.data;
}

export async function fetchProfile() {
  const response = await api.get('/auth/me');
  return response.data;
}

export function saveAuth({ token, user }) {
  localStorage.setItem('authToken', token);
  localStorage.setItem('authUser', JSON.stringify(user));
}

export function getAuthUser() {
  try {
    return JSON.parse(localStorage.getItem('authUser') || 'null');
  } catch (error) {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('authToken'));
}

export function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('authUser');
}
