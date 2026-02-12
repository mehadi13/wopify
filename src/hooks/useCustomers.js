import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useCustomers = (params = {}) => {
    return useQuery({
        queryKey: ['customers', params],
        queryFn: async () => {
            const sanitizedParams = Object.fromEntries(
                Object.entries(params).filter(([_, v]) => v !== undefined && v !== null)
            );

            const queryParams = new URLSearchParams({
                per_page: 20,
                ...sanitizedParams
            }).toString();

            return api.get(`customers?${queryParams}`);
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
};

export const useCreateCustomer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => api.post('customers', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['customers'] });
        },
    });
};
export const useUpdateCustomer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...data }) => api.put(`customers/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['customers'] });
        },
    });
};
