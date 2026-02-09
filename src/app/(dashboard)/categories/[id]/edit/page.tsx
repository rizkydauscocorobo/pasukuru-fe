"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/dashboard/page-header";
import { CategoryForm } from "@/app/(dashboard)/categories/_components/category-form";
import { ArrowLeft, FolderOpen, Home } from "lucide-react";
import { type CategoryFormData } from "@/app/(dashboard)/categories/_lib/validation";
import { toast } from "sonner";
import { useCategoryQuery } from "@/query/categories.query";
import { PageLoadingSpinner } from "@/components/page-loading-spinner";
import { useHeaders } from "@/providers/header-provider";

export default function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const {
    data: category,
    isLoading,
    error,
  } = useCategoryQuery(Number(resolvedParams.id));

  const handleSuccess = (data: CategoryFormData) => {
    // Redirect to categories page after successful update
    router.push("/categories");
  };

  const handleCancel = useCallback(() => {
    router.push("/categories");
  }, [router]);

  const handleError = (error: Error) => {
    // Error handling is already done in the hook with toast
    console.error("Category update error:", error);
    toast.error("Failed to update category. Please try again.");
  };

  const { setHeaders, clearHeaders } = useHeaders();

  // Memoize the custom headers JSX to prevent infinite re-renders
  const customHeaders = useMemo(
    () => (
      <PageHeader
        title="Edit Category"
        description={`Update "${category?.name}" category information`}
        actions={[
          {
            label: "Back to Categories",
            onClick: handleCancel,
            variant: "outline",
            icon: ArrowLeft,
          },
        ]}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: "Categories", href: "/categories", icon: FolderOpen },
          { label: `Edit ${category?.name || "Category"}` },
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

  // Loading state
  if (isLoading) {
    return <PageLoadingSpinner />;
  }

  // Error state
  if (error) {
    return (
      <div className="">
        <PageHeader
          title="Edit Category"
          description="Update category information"
          actions={[
            {
              label: "Back to Categories",
              onClick: handleCancel,
              variant: "outline",
              icon: ArrowLeft,
            },
          ]}
          className="mb-8"
        />
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <h3 className="text-sm font-medium text-red-900 mb-2">
            Error Loading Category
          </h3>
          <p className="text-sm text-red-800">
            Failed to load category data. Please try again or go back to the
            categories list.
          </p>
        </div>
      </div>
    );
  }

  // Category not found
  if (!category) {
    return (
      <div className="">
        <PageHeader
          title="Edit Category"
          description="Update category information"
          actions={[
            {
              label: "Back to Categories",
              onClick: handleCancel,
              variant: "outline",
              icon: ArrowLeft,
            },
          ]}
          className="mb-8"
        />
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
          <h3 className="text-sm font-medium text-yellow-900 mb-2">
            Category Not Found
          </h3>
          <p className="text-sm text-yellow-800">
            The category you're looking for doesn't exist or has been deleted.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Form Section */}
      <div className="lg:col-span-2">
        <CategoryForm
          mode="edit"
          initialData={{
            id: Number(resolvedParams.id),
            name: category.name,
            sortNo: category.sortNo,
          }}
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
