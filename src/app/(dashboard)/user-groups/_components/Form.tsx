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
import { useListQuery } from "@/services/users/query";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

  const {
    data: userList,
    isLoading: isLoadingUser,
    error: errorUser,
  } = useListQuery({
    page: 1,
    limit: 100,
    orderByField: "name",
    orderByDirection: "ASC",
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
        {/* User Group Name Field */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                User Group Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter user group name"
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
                Enter the user group name (2-100 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* About Field */}
        <FormField
          control={form.control}
          name="about"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">About</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter description about this user group"
                  disabled={isLoading}
                  className="w-full"
                  autoComplete="off"
                  aria-describedby="about-description about-error"
                  maxLength={100}
                />
              </FormControl>
              <FormDescription
                className="text-xs text-muted-foreground"
                id="about-description"
              >
                Enter a description about this user group (2-100 characters)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Users Field */}
        <div className="space-y-4">
          <FormLabel className="text-sm font-medium">
            Users <span className="text-destructive">*</span>
          </FormLabel>
          <FormDescription className="text-xs text-muted-foreground">
            Add users to this group (minimum 1, maximum 50)
          </FormDescription>

          {form.watch("users")?.map((_, index) => (
            <div key={index} className="flex gap-3 items-center">
              <FormField
                control={form.control}
                name={`users.${index}.userId`}
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <Select
                        disabled={isLoadingUser || isLoading}
                        onValueChange={(value) =>
                          field.onChange(parseInt(value))
                        }
                        value={field.value ? field.value.toString() : ""}
                      >
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              isLoadingUser
                                ? "Loading users..."
                                : errorUser
                                ? "Error loading users"
                                : "Select a user"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="max-h-[200px] overflow-y-auto">
                          {userList?.data?.map((user) => (
                            <SelectItem
                              key={user?.id?.toString() || ""}
                              value={user?.id?.toString() || ""}
                            >
                              {user?.name || ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {form.watch("users")?.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const currentGroups = form.getValues("users");
                    const newGroups = currentGroups.filter(
                      (_, i) => i !== index
                    );
                    form.setValue("users", newGroups);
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
              const currentGroups = form.getValues("users");
              if (currentGroups.length < 50) {
                form.setValue("users", [...currentGroups, { userId: 0 }]);
              }
            }}
            disabled={isLoading || form.watch("users")?.length >= 50}
            className="w-full"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add User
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
                {mode === "create" ? "Create User Group" : "Update User Group"}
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
