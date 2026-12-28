import { api } from '../../lib/apiClient.js';

export const getLibraryInfo = () => api('/library-info');
