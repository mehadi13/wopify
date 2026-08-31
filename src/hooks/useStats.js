import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';

export const useStats = () => {
    return useQuery({
        queryKey: ['wopify-stats'],
        queryFn: async () => {
            return api.get('wopify/v1/stats');
        },
        staleTime: 1000 * 60 * 2, // 2 minutes
        refetchOnWindowFocus: true,
    });
};
