"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCategoryQuery } from "@/query/categories.query";
import { Data as Category } from "@/types/categories";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  ArrowLeft,
  Edit,
  Calendar,
  User,
  Hash,
  Eye,
  EyeOff,
  FolderOpen,
  Clock,
  Home,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { useHeaders } from "@/providers/header-provider";

export default function CategoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const categoryId = Number(resolvedParams.id);

  const { data: category, isLoading, error } = useCategoryQuery(categoryId);

  const handleBack = useCallback(() => {
    router.push("/categories");
  }, [router]);

  const handleEdit = useCallback(() => {
    router.push(`/categories/${categoryId}/edit`);
  }, [router]);

  const { setHeaders, clearHeaders } = useHeaders();

  // Memoize the custom headers JSX to prevent infinite re-renders
  const customHeaders = useMemo(
    () => (
      <PageHeader
        title={category?.name || "Detail Category"}
        description={`Category details and information`}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: "Categories", href: "/categories", icon: FolderOpen },
          { label: `Detail ${category?.name || "Category"}` },
        ]}
        actions={[
          {
            label: "Back",
            onClick: handleBack,
            variant: "outline",
            icon: ArrowLeft,
          },
          {
            label: "Edit",
            onClick: handleEdit,
            icon: Edit,
          },
        ]}
      />
    ),
    [handleBack, handleEdit]
  );

  useEffect(() => {
    setHeaders(customHeaders);

    // Cleanup when component unmounts
    return () => clearHeaders();
  }, [customHeaders, setHeaders, clearHeaders]);

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-muted animate-pulse rounded" />
            <div className="h-4 w-64 bg-muted animate-pulse rounded" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-24 bg-muted animate-pulse rounded" />
            <div className="h-10 w-20 bg-muted animate-pulse rounded" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="h-6 w-32 bg-muted animate-pulse rounded" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-4 w-full bg-muted animate-pulse rounded" />
                <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="h-6 w-24 bg-muted animate-pulse rounded" />
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="h-4 w-full bg-muted animate-pulse rounded" />
                <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !category) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Category Not Found"
          description="The requested category could not be found"
          actions={[
            {
              label: "Back to Categories",
              onClick: handleBack,
              variant: "outline",
              icon: ArrowLeft,
            },
          ]}
        />

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <FolderOpen className="w-5 h-5" />
              Category Not Found
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              The category with ID "{categoryId}" doesn't exist or may have been
              deleted.
            </p>
            <Button onClick={handleBack} className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Categories
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Category Details */}
      <div className="lg:col-span-2 space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-primary" />
              Category Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category Name and Status */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Category Name
                  </label>
                  <p className="text-2xl font-semibold text-foreground">
                    {category.name}
                  </p>
                </div>
              </div>
              <Badge
                variant={category.isEnabled ? "default" : "secondary"}
                className={cn(
                  "text-sm font-medium",
                  category.isEnabled
                    ? "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
                )}
              >
                {category.isEnabled ? (
                  <>
                    <Eye className="w-3 h-3 mr-1" />
                    Active
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3 h-3 mr-1" />
                    Inactive
                  </>
                )}
              </Badge>
            </div>

            {/* Category Details Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Hash className="w-3 h-3" />
                  Category ID
                </label>
                <p className="text-lg font-mono bg-muted px-3 py-2 rounded-md">
                  {category.id}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Sort Order
                </label>
                <p className="text-lg font-semibold">{category.sortNo}</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <User className="w-3 h-3" />
                  Admin ID
                </label>
                <p className="text-lg">{category.adminId}</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Status
                </label>
                <p
                  className={cn(
                    "text-lg font-medium",
                    category.isEnabled ? "text-green-600" : "text-gray-500"
                  )}
                >
                  {category.isEnabled ? "Enabled" : "Disabled"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timestamps */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Timeline Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Created At
                </label>
                <p className="text-base">
                  {category.createdAt
                    ? formatDate(category.createdAt)
                    : "Not available"}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Last Updated
                </label>
                <p className="text-base">
                  {category.updatedAt
                    ? formatDate(category.updatedAt)
                    : "Not available"}
                </p>
              </div>

              {category.deletedAt && (
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-destructive flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Deleted At
                  </label>
                  <p className="text-base text-destructive">
                    {formatDate(category.deletedAt)}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1 space-y-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              onClick={handleEdit}
              className="w-full justify-start"
              variant="outline"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Category
            </Button>

            <Button
              onClick={handleBack}
              className="w-full justify-start"
              variant="outline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Categories
            </Button>
          </CardContent>
        </Card>

        {/* Help Information */}
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20">
          <CardHeader>
            <CardTitle className="text-lg text-blue-900 dark:text-blue-100">
              Category Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
              <p>• Categories help organize your content</p>
              <p>• Sort order determines display sequence</p>
              <p>• Active categories are visible to users</p>
              <p>• Use the edit button to modify details</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
