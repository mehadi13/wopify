import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useMarketingSettings = () => {
    return useQuery({
        queryKey: ['wopify_settings'],
        queryFn: async () => {
            const response = await api.get('wopify/v1/settings');
            return response || {};
        },
    });
};

export const useUpdateMarketingSettings = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => api.post('wopify/v1/settings', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['wopify_settings'] });
        },
    });
};
