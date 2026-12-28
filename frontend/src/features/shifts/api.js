import { api } from '../../lib/apiClient.js';

export const getShifts = () => api('/shifts');
export const updateShift = (id, body) => api(`/shifts/${id}`, 'PATCH', body);
