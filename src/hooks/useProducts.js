import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';

export const useProducts = (params = {}) => {
    return useQuery({
        queryKey: ['products', params],
        queryFn: async () => {
            const sanitizedParams = Object.fromEntries(
                Object.entries(params).filter(([_, v]) => v !== undefined && v !== null)
            );

            const queryParams = new URLSearchParams({
                per_page: 10,
                page: 1,
                ...sanitizedParams
            }).toString();

            return api.getPaginated(`products?${queryParams}`);
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        placeholderData: (previousData) => previousData,
    });
};

export const useCreateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (productData) => {
            return api.post('products', productData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, data }) => {
            return api.put(`products/${id}`, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};

export const useDeleteProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, force = true }) => {
            return api.delete(`products/${id}?force=${force}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
    });
};

export const useProductCategories = () => {
    return useQuery({
        queryKey: ['product_categories'],
        queryFn: () => api.get('products/categories?per_page=100'),
        staleTime: 1000 * 60 * 10,
    });
};

export const useProductTags = () => {
    return useQuery({
        queryKey: ['product_tags'],
        queryFn: () => api.get('products/tags?per_page=100'),
        staleTime: 1000 * 60 * 10,
    });
};
