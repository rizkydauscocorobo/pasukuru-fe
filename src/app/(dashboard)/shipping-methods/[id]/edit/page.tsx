"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

import { useHeaders } from "@/providers/header-provider";
import { toast } from "sonner";
import { ArrowLeft, FolderOpen, Home } from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { PageLoadingSpinner } from "@/components/page-loading-spinner";

import { FormComponent } from "../../_components/Form";
import { type FormData } from "../../_lib/validation";
import { CONTEXT } from "../../_lib/constant";

import { useDetailQuery } from "@/services/shipping-methods/query";

export default function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const { data, isLoading, error } = useDetailQuery(Number(resolvedParams.id));

  const handleSuccess = (data: FormData) => {
    router.push(CONTEXT.redirectPath);
  };

  const handleCancel = useCallback(() => {
    router.push(CONTEXT.redirectPath);
  }, [router]);

  const handleError = (error: Error) => {
    // Error handling is already done in the hook with toast
    console.error(`${CONTEXT.name} update error:`, error);
    toast.error(`Failed to update ${CONTEXT.name}. Please try again.`);
  };

  const { setHeaders, clearHeaders } = useHeaders();

  const customHeaders = useMemo(
    () => (
      <PageHeader
        title={`Edit ${CONTEXT.name}`}
        description={`Update "${data?.name}" ${CONTEXT.name} information`}
        actions={[
          {
            label: `Back to ${CONTEXT.name}`,
            onClick: handleCancel,
            variant: "outline",
            icon: ArrowLeft,
          },
        ]}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: CONTEXT.name, href: CONTEXT.redirectPath, icon: FolderOpen },
          { label: `Edit ${data?.name || CONTEXT.name}` },
        ]}
      />
    ),
    [handleCancel, data]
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
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <h3 className="text-sm font-medium text-red-900 mb-2">
          Error Loading ${CONTEXT.name}
        </h3>
        <p className="text-sm text-red-800">
          Failed to load ${CONTEXT.name} data. Please try again or go back to
          the ${CONTEXT.name} list.
        </p>
      </div>
    );
  }

  // Data not found
  if (!data) {
    return (
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
        <h3 className="text-sm font-medium text-yellow-900 mb-2">
          ${CONTEXT.name} Not Found
        </h3>
        <p className="text-sm text-yellow-800">
          The ${CONTEXT.name} you're looking for doesn't exist or has been
          deleted. Please go back to the ${CONTEXT.name} list to view or create
          a new ${CONTEXT.name}.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Form Section */}
      <div className="lg:col-span-2">
        <FormComponent
          mode="edit"
          initialData={data}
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
            {CONTEXT.name} Guidelines
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Choose a clear, descriptive name for your {CONTEXT.name}</li>
            <li>• Select appropriate colors for text and background</li>
            <li>• Use 6-digit hex codes for color values (e.g., ffffff)</li>
            <li>• Use sort numbers to control the display order</li>
            <li>• Lower sort numbers appear first in lists</li>
            <li>
              • {CONTEXT.name} names must be unique and between 2-100 characters
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
