import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useMarketingSettings = () => {
    return useQuery({
        queryKey: ['woopify_settings'],
        queryFn: async () => {
            const response = await api.get('woopify/v1/settings');
            return response || {};
        },
    });
};

export const useUpdateMarketingSettings = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => api.post('woopify/v1/settings', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['woopify_settings'] });
        },
    });
};
