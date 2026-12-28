import { api } from '../../lib/apiClient.js';

export const getUsers = () => api('/users');
export const resetPassword = (id) => api(`/users/${id}/reset-password`, 'PATCH');
