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
        {/* Category Name Field */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                {CONTEXT.name} Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder={`Enter ${CONTEXT.name} name`}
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

        {/* Color Field */}
        <FormField
          control={form.control}
          name="color"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Color <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="flex gap-2 items-center">
                  <Input
                    {...field}
                    type="text"
                    placeholder="ffffff"
                    disabled={isLoading}
                    className="flex-1"
                    autoComplete="off"
                    aria-describedby="color-description color-error"
                    maxLength={6}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9A-Fa-f]/g, "");
                      field.onChange(value);
                    }}
                  />
                  <div
                    className="w-10 h-10 rounded border border-gray-300 flex-shrink-0"
                    style={{
                      backgroundColor: field.value
                        ? `#${field.value}`
                        : "#ffffff",
                    }}
                  />
                </div>
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="color-description"
              >
                Enter a 6-digit hex color code (without #)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Background Color Field */}
        <FormField
          control={form.control}
          name="background_color"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Background Color <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="flex gap-2 items-center">
                  <Input
                    {...field}
                    type="text"
                    placeholder="ffffff"
                    disabled={isLoading}
                    className="flex-1"
                    autoComplete="off"
                    aria-describedby="background-color-description background-color-error"
                    maxLength={6}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9A-Fa-f]/g, "");
                      field.onChange(value);
                    }}
                  />
                  <div
                    className="w-10 h-10 rounded border border-gray-300 flex-shrink-0"
                    style={{
                      backgroundColor: field.value
                        ? `#${field.value}`
                        : "#ffffff",
                    }}
                  />
                </div>
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="background-color-description"
              >
                Enter a 6-digit hex background color code (without #)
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
                {mode === "create"
                  ? `Create ${CONTEXT.name}`
                  : `Update ${CONTEXT.name}`}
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
