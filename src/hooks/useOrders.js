import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useOrders = (params = {}) => {
    return useQuery({
        queryKey: ['orders', params],
        queryFn: async () => {
            const sanitizedParams = Object.fromEntries(
                Object.entries(params).filter(([_, v]) => v !== undefined && v !== null && v !== '')
            );

            const queryParams = new URLSearchParams({
                per_page: 20,
                ...sanitizedParams
            }).toString();

            return api.getPaginated(`orders?${queryParams}`);
        },
        staleTime: 1000 * 60 * 2, // 2 minutes
        placeholderData: (previousData) => previousData,
    });
};

export const useCreateOrder = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (orderData) => {
            return api.post('orders', orderData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['orders'] });
        },
    });
};
