import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';

export const usePages = () => {
    return useQuery({
        queryKey: ['wp-pages'],
        queryFn: async () => {
            try {
                const pages = await api.get('wp/v2/pages?per_page=100&status=publish');
                return Array.isArray(pages) ? pages : [];
            } catch (err) {
                console.error('Failed to fetch WordPress pages:', err);
                return [];
            }
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
};
