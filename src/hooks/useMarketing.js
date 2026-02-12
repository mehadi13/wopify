import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useMarketingSettings = () => {
    return useQuery({
        queryKey: ['announcement_banner_settings'],
        queryFn: async () => {
            // Note: api.get implementation in api.js directly returns response.json(), 
            // so we don't need additional .data access if the API returns the object directly.
            // However, based on the previous error context, let's keep it safe.
            // If api.get returns the direct JSON object:
            const response = await api.get('woopify/v1/settings');
            return response?.announcement_banner || {};
        },
    });
};

export const useUpdateMarketingSettings = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => api.post('woopify/v1/settings', { announcement_banner: data }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['announcement_banner_settings'] });
        },
    });
};
