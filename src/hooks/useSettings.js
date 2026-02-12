import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useSettings = (group = 'general') => {
    return useQuery({
        queryKey: ['settings', group],
        queryFn: () => api.get(`settings/${group}`),
    });
};

export const useUpdateSettings = (group = 'general') => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => api.post(`settings/${group}/batch`, { update: data }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['settings', group] });
        },
    });
};

export const usePaymentGateways = () => {
    return useQuery({
        queryKey: ['payment_gateways'],
        queryFn: () => api.get('payment_gateways'),
    });
};

export const useUpdatePaymentGateway = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...data }) => api.put(`payment_gateways/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['payment_gateways'] });
        },
    });
};
