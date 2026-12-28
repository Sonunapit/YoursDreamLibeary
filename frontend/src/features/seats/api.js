import { api } from '../../lib/apiClient.js';

export const getAvailability = () => api('/seats/availability');
export const createSeat = (body) => api('/seats', 'POST', body);
export const updateSeat = (id, body) => api(`/seats/${id}`, 'PATCH', body);
export const bookSeat = (id, body) => api(`/seats/${id}/book`, 'POST', body);
export const freeSeat = (id, shift) => api(`/seats/${id}/book/${shift}`, 'DELETE');
