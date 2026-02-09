"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  categoryFormSchema,
  type CategoryFormData,
  transformSortNumber,
} from "../_lib/validation";
import { useCreateCategoryMutation, useUpdateCategoryMutation } from "@/query/categories.query";

interface UseCategoryFormOptions {
  mode?: "create" | "edit";
  initialData?: Partial<CategoryFormData & { id?: number }>;
  onSuccess?: (data: CategoryFormData) => void;
  onError?: (error: Error) => void;
}

export function useCategoryForm(options: UseCategoryFormOptions = {}) {
  const { mode = "create", initialData, onSuccess, onError } = options;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Initialize React Query mutations
  const createMutation = useCreateCategoryMutation();
  const updateMutation = useUpdateCategoryMutation();

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: initialData?.name || "",
      sortNo: initialData?.sortNo || 0,
    },
    mode: "onChange", // Validate on change for better UX
  });

  const onSubmit = async (data: CategoryFormData) => {
    setIsLoading(true);

    try {
      // Transform data to match API structure
      const apiData = {
        name: data.name,
        sortNo: transformSortNumber(data.sortNo),
      };

      let result;
      
      if (mode === "create") {
        result = await createMutation.mutateAsync(apiData);
      } else {
        if (!initialData?.id) {
          throw new Error("Category ID is required for update");
        }
        result = await updateMutation.mutateAsync({
          id: initialData.id,
          ...apiData,
        });
      }

      // Success handling
      toast.success(
        mode === "create"
          ? "Category created successfully!"
          : "Category updated successfully!"
      );

      if (onSuccess) {
        onSuccess(data);
      } else {
        // Default behavior: redirect to categories page
        router.push("/categories");
      }

      return result;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";

      toast.error(errorMessage);

      if (onError) {
        onError(error instanceof Error ? error : new Error(errorMessage));
      }

      console.error(`Category ${mode} error:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    form.reset({
      name: initialData?.name || "",
      sortNo: initialData?.sortNo || 0,
    });
  };

  const isDirty = form.formState.isDirty;
  const isValid = form.formState.isValid;
  const errors = form.formState.errors;

  return {
    form,
    isLoading,
    isDirty,
    isValid,
    errors,
    onSubmit: form.handleSubmit(onSubmit),
    resetForm,
    setValue: form.setValue,
    getValues: form.getValues,
    watch: form.watch,
    mode,
  };
}

export type UseCategoryFormReturn = ReturnType<typeof useCategoryForm>;
