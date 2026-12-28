import { api } from '../../lib/apiClient.js';

export const createChange = (body) => api('/changes', 'POST', body);
export const getMyChanges = () => api('/changes/me');
export const getPendingChanges = () => api('/changes?status=pending');
export const approveChange = (id) => api(`/changes/${id}/approve`, 'PATCH');
export const rejectChange = (id, body) => api(`/changes/${id}/reject`, 'PATCH', body);
