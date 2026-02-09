"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

import { ArrowLeft, Home, FolderOpen, Plus } from "lucide-react";
import { toast } from "sonner";

import { useHeaders } from "@/providers/header-provider";

import { PageHeader } from "@/components/dashboard/page-header";
import { type FormData } from "../_lib/validation";
import { FormComponent } from "../_components/Form";
import { CONTEXT } from "../_lib/constant";

export default function CreateCategoryPage() {
  const router = useRouter();

  const handleSuccess = (data: FormData) => {
    // Redirect to categories page after successful creation
    router.push(CONTEXT.redirectPath);
  };

  const handleCancel = useCallback(() => {
    router.push(CONTEXT.redirectPath);
  }, [router]);

  const handleError = (error: Error) => {
    // Error handling is already done in the hook with toast
    console.error("Category creation error:", error);
    toast.error("Failed to create category. Please try again.");
  };
  const { setHeaders, clearHeaders } = useHeaders();

  // Memoize the custom headers JSX to prevent infinite re-renders
  const customHeaders = useMemo(
    () => (
      <PageHeader
        title={`Create ${CONTEXT.name}`}
        description={`Add a new ${CONTEXT.name} to organize your content effectively`}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: CONTEXT.name, href: CONTEXT.redirectPath, icon: FolderOpen },
          { label: "Create", icon: Plus },
        ]}
        actions={[
          {
            label: "Back to List",
            onClick: handleCancel,
            variant: "outline",
            icon: ArrowLeft,
          },
        ]}
      />
    ),
    [handleCancel]
  );

  useEffect(() => {
    setHeaders(customHeaders);

    // Cleanup when component unmounts
    return () => clearHeaders();
  }, [customHeaders, setHeaders, clearHeaders]);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Form Section */}
      <div className="lg:col-span-2">
        <FormComponent
          mode="create"
          onSuccess={handleSuccess}
          onError={handleError}
          onCancel={handleCancel}
          showCard={true}
          className="w-full"
        />
      </div>

      {/* Help Section */}
      <div className="lg:col-span-1">
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 sticky top-6">
          <h3 className="text-sm font-medium text-blue-900 mb-2">
            Category Guidelines
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Choose a clear, descriptive name for your category</li>
            <li>• Select appropriate colors for text and background</li>
            <li>• Use 6-digit hex codes for color values (e.g., ffffff)</li>
            <li>• Use sort numbers to control the display order</li>
            <li>• Lower sort numbers appear first in lists</li>
            <li>
              • Category names must be unique and between 2-100 characters
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
