import { api } from '../../lib/apiClient.js';

export const createRequest = (body) => api('/requests', 'POST', body);
export const getMyRequests = () => api('/requests/me');
export const getPendingRequests = () => api('/requests?status=pending');
export const cancelRequest = (id) => api(`/requests/${id}`, 'DELETE');
export const rejectRequest = (id, body) => api(`/requests/${id}/reject`, 'PATCH', body);
