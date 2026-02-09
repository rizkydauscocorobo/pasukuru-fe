"use client";

import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Save, X } from "lucide-react";
import { useCategoryForm } from "../_hooks/use-category-form";
import { type CategoryFormData } from "../_lib/validation";

interface CategoryFormProps {
  mode?: "create" | "edit";
  initialData?: Partial<CategoryFormData>;
  onSuccess?: (data: CategoryFormData) => void;
  onError?: (error: Error) => void;
  onCancel?: () => void;
  className?: string;
  showCard?: boolean;
}

export function CategoryForm({
  mode = "create",
  initialData,
  onSuccess,
  onError,
  onCancel,
  className = "",
  showCard = true,
}: CategoryFormProps) {
  const { form, isLoading, isDirty, isValid, onSubmit, resetForm } =
    useCategoryForm({
      mode,
      initialData,
      onSuccess,
      onError,
    });

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      resetForm();
    }
  };

  const formContent = (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Category Name Field */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Category Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter category name"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="off"
                  aria-describedby="name-description name-error"
                  maxLength={100}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="name-description"
              >
                Enter a unique name for the category (2-100 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Sort Number Field */}
        <FormField
          control={form.control}
          name="sortNo"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Sort Number <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  placeholder="Enter sort number"
                  disabled={isLoading}
                  className="w-full"
                  min="0"
                  max="9999"
                  step="1"
                  aria-describedby="sortno-description sortno-error"
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? 0 : parseInt(value, 10));
                  }}
                  value={field.value || ""}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="sortno-description"
              >
                Enter a number to determine the display order (0-9999)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            type="submit"
            disabled={isLoading || !isValid}
            className="flex-1 sm:flex-none sm:min-w-[120px]"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {mode === "create" ? "Creating..." : "Updating..."}
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {mode === "create" ? "Create Category" : "Update Category"}
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isLoading}
            className="flex-1 sm:flex-none sm:min-w-[100px]"
          >
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Dirty State Indicator */}
        {isDirty && !isLoading && (
          <div className="text-xs text-muted-foreground border-l-2 border-orange-400 pl-3 py-2 bg-orange-50 rounded-r">
            You have unsaved changes
          </div>
        )}
      </form>
    </Form>
  );

  if (showCard) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            {mode === "create" ? "Create New Category" : "Edit Category"}
          </CardTitle>
        </CardHeader>
        <CardContent>{formContent}</CardContent>
      </Card>
    );
  }

  return <div className={className}>{formContent}</div>;
}

export default CategoryForm;
