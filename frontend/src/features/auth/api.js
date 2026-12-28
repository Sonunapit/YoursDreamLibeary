import { api } from '../../lib/apiClient.js';

export const me = () => api('/auth/me');
export const register = (body) => api('/auth/register', 'POST', body);
export const login = (body) => api('/auth/login', 'POST', body);
export const logout = () => api('/auth/logout', 'POST');
export const changePassword = (body) => api('/auth/change-password', 'PATCH', body);
