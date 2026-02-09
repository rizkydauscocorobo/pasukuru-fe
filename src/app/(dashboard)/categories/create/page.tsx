"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/dashboard/page-header";
import { CategoryForm } from "@/app/(dashboard)/categories/_components/category-form";
import { ArrowLeft, Home, FolderOpen, Plus } from "lucide-react";
import { type CategoryFormData } from "@/app/(dashboard)/categories/_lib/validation";
import { toast } from "sonner";
import { useHeaders } from "@/providers/header-provider";

export default function CreateCategoryPage() {
  const router = useRouter();

  const handleSuccess = (data: CategoryFormData) => {
    // Redirect to categories page after successful creation
    router.push("/categories");
  };

  const handleCancel = useCallback(() => {
    router.push("/categories");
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
        title="Create Category"
        description="Add a new category to organize your content effectively"
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: "Categories", href: "/categories", icon: FolderOpen },
          { label: "Create", icon: Plus },
        ]}
        actions={[
          {
            label: "Back to Categories",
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
        <CategoryForm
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
