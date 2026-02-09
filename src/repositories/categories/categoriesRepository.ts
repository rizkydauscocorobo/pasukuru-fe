import apiClient from "@/repositories/apiClient";
import {
  getCategoriesParam,
  getCategoryParam,
  createCategoryParam,
  updateCategoryParam,
  deleteCategoryParam,
} from "./categoriesRepository.param";
import { Data as Category } from "@/types/categories";
import { PaginatedResponse } from "@/types/base-response.types";

export const getCategories = async ({
  page = 1,
  limit = 10,
  searchFieldName = "",
  searchQuery = "",
  orderByField = "createdAt",
  orderByDirection = "DESC",
}: getCategoriesParam = {}) => {
  const params = new URLSearchParams();

  params.append("page", page.toString());
  params.append("limit", limit.toString());

  if (searchFieldName) {
    params.append("searchFieldName", searchFieldName);
  }

  if (searchQuery) {
    params.append("searchQuery", searchQuery);
  }

  if (orderByField) {
    params.append("orderByField", orderByField);
  }

  if (orderByDirection) {
    params.append("orderByDirection", orderByDirection);
  }

  return await apiClient.get<PaginatedResponse<Category>>(
    `/categories?${params.toString()}`
  );
};

export const getCategory = async ({ id }: getCategoryParam) => {
  return await apiClient.get<Category>(`/categories/${id}`);
};

export const createCategory = async ({
  name,
  sortNo,
  description,
  status,
}: createCategoryParam) => {
  return await apiClient.post(`/categories`, {
    name,
    sortNo,
    description,
    status,
  });
};

export const updateCategory = async ({
  id,
  name,
  sortNo,
  description,
  status,
}: updateCategoryParam) => {
  const updateData: any = {};
  if (name !== undefined) updateData.name = name;
  if (sortNo !== undefined) updateData.sortNo = sortNo;
  if (description !== undefined) updateData.description = description;
  if (status !== undefined) updateData.status = status;

  return await apiClient.put(`/categories/${id}`, updateData);
};

export const deleteCategory = async ({ id }: deleteCategoryParam) => {
  return await apiClient.delete(`/categories/${id}`);
};
