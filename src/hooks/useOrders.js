import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';

export const useOrders = (params = {}) => {
    return useQuery({
        queryKey: ['orders', params],
        queryFn: async () => {
            const sanitizedParams = Object.fromEntries(
                Object.entries(params).filter(([_, v]) => v !== undefined && v !== null)
            );

            const queryParams = new URLSearchParams({
                per_page: 20,
                ...sanitizedParams
            }).toString();

            return api.get(`orders?${queryParams}`);
        },
        staleTime: 1000 * 60 * 2, // 2 minutes
    });
};
