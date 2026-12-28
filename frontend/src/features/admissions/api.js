import { api } from '../../lib/apiClient.js';

export const approveAdmission = (id, body) => api(`/admissions/approve/${id}`, 'POST', body);
export const getActiveAdmissions = () => api('/admissions?status=active');
export const getMyAdmissions = () => api('/admissions/me');
export const deactivate = (id) => api(`/admissions/${id}/deactivate`, 'PATCH');
