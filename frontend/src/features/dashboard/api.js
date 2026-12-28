import { api } from '../../lib/apiClient.js';

export const getStudentDashboard = () => api('/dashboard/student');
export const getAdminDashboard = () => api('/dashboard/admin');
