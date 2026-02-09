import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_CATEGORIES_KEY } from '@/constants/query.constant';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from '@/repositories/categories/categoriesRepository';
import {
  getCategoriesParam,
  createCategoryParam,
  updateCategoryParam,
} from '@/repositories/categories/categoriesRepository.param';

// Query hooks for server data
export const useCategoriesQuery = (params?: getCategoriesParam) => {
  return useQuery({
    queryKey: [QUERY_CATEGORIES_KEY, params],
    queryFn: async () => {
      const { data } = await getCategories(params);
      return data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCategoryQuery = (id: number) => {
  return useQuery({
    queryKey: [QUERY_CATEGORIES_KEY, id],
    queryFn: async () => {
      const { data } = await getCategory({ id });
      return data;
    },
    enabled: !!id,
  });
};

export const useCreateCategoryMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (categoryData: createCategoryParam) => {
      const { data } = await createCategory(categoryData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_CATEGORIES_KEY] });
    },
  });
};

export const useUpdateCategoryMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (categoryData: updateCategoryParam) => {
      const { data } = await updateCategory(categoryData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_CATEGORIES_KEY] });
    },
  });
};

export const useDeleteCategoryMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      await deleteCategory({ id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_CATEGORIES_KEY] });
    },
  });
};