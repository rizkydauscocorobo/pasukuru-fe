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
        {/* Name Field */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Full Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter full name"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="name"
                  aria-describedby="name-description name-error"
                  maxLength={100}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="name-description"
              >
                Enter the user's full name (2-100 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Email Address <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  placeholder="Enter email address"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="email"
                  aria-describedby="email-description email-error"
                  maxLength={255}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="email-description"
              >
                Enter a valid email address (max 255 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Password <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="password"
                  placeholder="Enter password"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="new-password"
                  aria-describedby="password-description password-error"
                  maxLength={255}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="password-description"
              >
                Enter a secure password (8-255 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Name Kana Field */}
        <FormField
          control={form.control}
          name="nameKana"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">Name (Kana)</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  type="text"
                  placeholder="Enter name in katakana"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="off"
                  aria-describedby="nameKana-description"
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="nameKana-description"
              >
                Enter the user's name in katakana (optional)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Nickname Field */}
        <FormField
          control={form.control}
          name="nickname"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">Nickname</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  type="text"
                  placeholder="Enter nickname"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="off"
                  aria-describedby="nickname-description"
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="nickname-description"
              >
                Enter a nickname for the user (optional)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Company Name Field */}
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Company Name
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  type="text"
                  placeholder="Enter company name"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="organization"
                  aria-describedby="companyName-description"
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="companyName-description"
              >
                Enter the user's company name (optional)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Phone Field */}
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Phone Number
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  type="tel"
                  placeholder="Enter phone number"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="tel"
                  aria-describedby="phone-description"
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="phone-description"
              >
                Enter the user's phone number (optional)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Post Code Field */}
        <FormField
          control={form.control}
          name="postCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">Postal Code</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  type="text"
                  placeholder="Enter postal code"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="postal-code"
                  aria-describedby="postCode-description"
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="postCode-description"
              >
                Enter the user's postal code (optional)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Address Field */}
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">Address</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  type="text"
                  placeholder="Enter address"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="street-address"
                  aria-describedby="address-description"
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="address-description"
              >
                Enter the user's address (optional)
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
                {mode === "create" ? "Create User" : "Update User"}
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
