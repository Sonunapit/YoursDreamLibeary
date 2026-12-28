import { useQuery } from '@tanstack/react-query';
import { getLibraryInfo } from '../features/library/api.js';

export const useLibrary = () => useQuery({ queryKey: ['library'], queryFn: getLibraryInfo });