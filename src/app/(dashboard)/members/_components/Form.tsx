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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

import { Loader2, Save, X, Upload, User, Mail, Lock, Shield } from "lucide-react";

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
        {/* Avatar File Upload Field */}
        <FormField
          control={form.control}
          name="avatarFile"
          render={({ field: { value, onChange, ...field } }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                <User className="inline w-4 h-4 mr-2" />
                Avatar Image <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="flex items-center gap-3">
                  <Input
                    {...field}
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    disabled={isLoading}
                    className="w-full"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      onChange(file);
                    }}
                    aria-describedby="avatar-description avatar-error"
                  />
                  <Upload className="h-4 w-4 text-muted-foreground" />
                </div>
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="avatar-description"
              >
                Upload an avatar image (JPEG, PNG, GIF, or WebP, max 5MB)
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
                <Mail className="inline w-4 h-4 mr-2" />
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
                  maxLength={254}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="email-description"
              >
                Enter a valid email address (5-254 characters)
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
                <Lock className="inline w-4 h-4 mr-2" />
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
                  maxLength={128}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="password-description"
              >
                Password must be 8-128 characters with uppercase, lowercase, number, and special character
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Status Type ID Field */}
        <FormField
          control={form.control}
          name="statusTypeId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                <Shield className="inline w-4 h-4 mr-2" />
                Status <span className="text-destructive">*</span>
              </FormLabel>
              <Select
                onValueChange={(value) => field.onChange(Number(value))}
                value={field.value?.toString()}
                disabled={isLoading}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select member status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="1">Active</SelectItem>
                  <SelectItem value="2">Inactive</SelectItem>
                  <SelectItem value="3">Invited</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription className="text-xs text-muted-foreground">
                Select the member's current status
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Email Notifications Field */}
        <FormField
          control={form.control}
          name="isMailNotifyEnabled"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={isLoading}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm font-medium">
                  Enable Email Notifications
                </FormLabel>
                <FormDescription className="text-xs text-muted-foreground">
                  Allow this member to receive email notifications
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        {/* Memo Field */}
        <FormField
          control={form.control}
          name="memo"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                Memo
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter optional memo"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="off"
                  aria-describedby="memo-description"
                  maxLength={500}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="memo-description"
              >
                Optional memo or notes about this member (max 500 characters)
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
                  ? "Create Member"
                  : "Update Member"}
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
