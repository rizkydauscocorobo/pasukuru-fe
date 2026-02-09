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

import { Loader2, Save, X, Plus, Trash2 } from "lucide-react";

import { useContextForm } from "../_hooks/use-form";
import { type FormData } from "../_lib/validation";
import { CONTEXT } from "../_lib/constant";

interface FormProps {
  mode?: "create" | "edit";
  initialData?: Partial<FormData>;
  onSuccess?: (data: FormData) => void;
  onError?: (error: Error) => void;
  onCancel?: () => void;
  className?: string;
  showCard?: boolean;
}

export function FormComponent({
  mode = "create",
  initialData,
  onSuccess,
  onError,
  onCancel,
  className = "",
  showCard = true,
}: FormProps) {
  const { form, isLoading, isDirty, isValid, onSubmit, resetForm } =
    useContextForm({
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
        {/* Shipping Method Name Field */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Shipping Method Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter shipping method name"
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
                Enter the shipping method name (2-100 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Variations Field */}
        <div className="space-y-4">
          <FormLabel className="text-sm font-medium">
            Shipping Variations <span className="text-destructive">*</span>
          </FormLabel>
          <FormDescription className="text-xs text-muted-foreground">
            Add different pricing options for this shipping method (minimum 1,
            maximum 50)
          </FormDescription>

          {form.watch("variations")?.map((_, index) => (
            <div key={index} className="flex gap-3 items-end">
              <div className="flex-1">
                <FormField
                  control={form.control}
                  name={`variations.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium">
                        Variation Name{" "}
                        <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          placeholder="e.g., Standard, Express"
                          disabled={isLoading}
                          className="w-full"
                          maxLength={100}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex-1">
                <FormField
                  control={form.control}
                  name={`variations.${index}.price`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium">
                        Price <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          placeholder="0"
                          disabled={isLoading}
                          className="w-full"
                          min="0"
                          max="999999999"
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {form.watch("variations")?.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const currentVariations = form.getValues("variations");
                    const newVariations = currentVariations.filter(
                      (_, i) => i !== index
                    );
                    form.setValue("variations", newVariations);
                  }}
                  disabled={isLoading}
                  className="h-10 px-3"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              const currentVariations = form.getValues("variations");
              if (currentVariations.length < 50) {
                form.setValue("variations", [
                  ...currentVariations,
                  { name: "", price: 0 },
                ]);
              }
            }}
            disabled={isLoading || form.watch("variations")?.length >= 50}
            className="w-full"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Variation
          </Button>
        </div>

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
                {mode === "create"
                  ? "Create Shipping Method"
                  : "Update Shipping Method"}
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
            {mode === "create"
              ? `Create New ${CONTEXT.name}`
              : `Edit ${CONTEXT.name}`}
          </CardTitle>
        </CardHeader>
        <CardContent>{formContent}</CardContent>
      </Card>
    );
  }

  return <div className={className}>{formContent}</div>;
}

export default FormComponent;
