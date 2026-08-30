import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useInstallPlugin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (slug) => {
            return await api.post('woopify/v1/install-plugin', { slug });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['payment-gateways'] });
        }
    });
};
