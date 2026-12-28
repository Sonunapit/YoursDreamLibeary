import { api } from '../../lib/apiClient.js';

export const getNotifications = () => api('/notifications');
export const readAll = () => api('/notifications/read-all', 'PATCH');
