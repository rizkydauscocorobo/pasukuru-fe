"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { formSchema, type FormData } from "../_lib/validation";
import { CONTEXT } from "../_lib/constant";

import { useCreateMutation, useUpdateMutation } from "@/services/members/query";

interface UseFormOptions {
  mode?: "create" | "edit";
  initialData?: Partial<FormData & { id?: number }>;
  onSuccess?: (data: FormData) => void;
  onError?: (error: Error) => void;
}

export function useContextForm(options: UseFormOptions = {}) {
  const { mode = "create", initialData, onSuccess, onError } = options;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Initialize React Query mutations
  const createMutation = useCreateMutation();
  const updateMutation = useUpdateMutation();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      avatarImageFileId: initialData?.avatarImageFileId || undefined,
      password: initialData?.password || "",
      email: initialData?.email || "",
      statusTypeId: initialData?.statusTypeId || 0,
      id: initialData?.id || undefined,
    },
    mode: "onChange", // Validate on change for better UX
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value instanceof File) {
        formData.append(key, value);
      } else if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });

    try {
      let result;

      if (mode === "create") {
        result = await createMutation.mutateAsync(formData);
      } else {
        if (!initialData?.id) {
          throw new Error(`${CONTEXT.name} ID is required for update`);
        }
        formData.delete("id");
        result = await updateMutation.mutateAsync({
          id: initialData.id,
          data: formData,
        });
      }

      // Success handling
      toast.success(
        mode === "create"
          ? `${CONTEXT.name} created successfully!`
          : `${CONTEXT.name} updated successfully!`
      );

      if (onSuccess) {
        onSuccess(data);
      } else {
        // Default behavior: redirect to item-labels page
        router.push(CONTEXT.redirectPath);
      }

      return result;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";

      toast.error(errorMessage);

      if (onError) {
        onError(error instanceof Error ? error : new Error(errorMessage));
      }

      console.error(`${CONTEXT.name} ${mode} error:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    form.reset({
      avatarImageFileId: initialData?.avatarImageFileId || undefined,
      password: initialData?.password || "",
      email: initialData?.email || "",
      statusTypeId: initialData?.statusTypeId || 0,
      id: initialData?.id || undefined,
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

export type UseCategoryFormReturn = ReturnType<typeof useContextForm>;
