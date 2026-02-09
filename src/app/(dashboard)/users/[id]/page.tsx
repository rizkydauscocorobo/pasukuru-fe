"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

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
  Mail,
  Phone,
  Building,
  MapPin,
  CreditCard,
  UserCheck,
} from "lucide-react";

import { cn, formatDate } from "@/lib/utils";
import { useHeaders } from "@/providers/header-provider";

import { useDetailQuery } from "@/services/users/query";
import { CONTEXT } from "../_lib/constant";

export default function DetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = React.use(params);
  const id = Number(resolvedParams.id);

  const { data, isLoading, error } = useDetailQuery(id);

  const handleBack = useCallback(() => {
    router.push(CONTEXT.redirectPath);
  }, [router]);

  const handleEdit = useCallback(() => {
    router.push(`${CONTEXT.redirectPath}/${id}/edit`);
  }, [router, id]);

  const { setHeaders, clearHeaders } = useHeaders();

  // Memoize the custom headers JSX to prevent infinite re-renders
  const customHeaders = useMemo(
    () => (
      <PageHeader
        title={data?.name || `Detail ${CONTEXT.name}`}
        description={`${CONTEXT.name} details and information`}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: CONTEXT.name, href: CONTEXT.redirectPath, icon: FolderOpen },
          { label: `Detail ${data?.name || CONTEXT.name}` },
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
  if (error || !data) {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <FolderOpen className="w-5 h-5" />
            {CONTEXT.name} Not Found
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            The {CONTEXT.name} with ID "{id}" doesn't exist or may have been
            deleted.
          </p>
          <Button onClick={handleBack} className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {CONTEXT.name}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-primary" />
              {CONTEXT.name} Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <section className="flex items-start justify-between gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  {CONTEXT.name} Name
                </label>
                <p className="text-2xl font-semibold text-foreground">
                  {data.name}
                </p>
              </div>

              <Badge
                variant={data.isEnabled ? "default" : "secondary"}
                className={cn(
                  "text-sm font-medium",
                  data.isEnabled
                    ? "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
                )}
              >
                {data.isEnabled ? (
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
            </section>

            {/* User Details Grid */}
            <section className="grid gap-6">
              {/* Personal Information Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Personal Information
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      User ID
                    </label>
                    <p className="text-lg font-mono bg-muted px-3 py-2 rounded-md">
                      {data.id}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <UserCheck className="w-3 h-3" />
                      Admin ID
                    </label>
                    <p className="text-lg">{data.adminId || "N/A"}</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Full Name
                    </label>
                    <p className="text-lg font-medium">{data.name}</p>
                  </div>

                  {data.nameKana && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <User className="w-3 h-3" />
                        Name (Kana)
                      </label>
                      <p className="text-lg">{data.nameKana}</p>
                    </div>
                  )}

                  {data.nickname && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <User className="w-3 h-3" />
                        Nickname
                      </label>
                      <p className="text-lg">{data.nickname}</p>
                    </div>
                  )}

                  {data.companyName && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <Building className="w-3 h-3" />
                        Company
                      </label>
                      <p className="text-lg">{data.companyName}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">
                      Status
                    </label>
                    <p
                      className={cn(
                        "text-lg font-medium",
                        data.isEnabled ? "text-green-600" : "text-gray-500"
                      )}
                    >
                      {data.isEnabled ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Contact Information
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      Email Address
                    </label>
                    <p className="text-lg font-mono bg-muted px-3 py-2 rounded-md">
                      {data.email}
                    </p>
                  </div>

                  {data.phone && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        Phone Number
                      </label>
                      <p className="text-lg">{data.phone}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Address Information Section */}
              {(data.postCode || data.address) && (
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Address Information
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {data.postCode && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                          <CreditCard className="w-3 h-3" />
                          Postal Code
                        </label>
                        <p className="text-lg font-mono bg-muted px-3 py-2 rounded-md">
                          {data.postCode}
                        </p>
                      </div>
                    )}

                    {data.address && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          Address
                        </label>
                        <p className="text-lg">{data.address}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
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
                  {data.createdAt
                    ? formatDate(data.createdAt)
                    : "Not available"}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Last Updated
                </label>
                <p className="text-base">
                  {data.updatedAt
                    ? formatDate(data.updatedAt)
                    : "Not available"}
                </p>
              </div>

              {data.deletedAt && (
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-destructive flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Deleted At
                  </label>
                  <p className="text-base text-destructive">
                    {formatDate(data.deletedAt)}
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
              Edit {CONTEXT.name}
            </Button>

            <Button
              onClick={handleBack}
              className="w-full justify-start"
              variant="outline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to {CONTEXT.name}
            </Button>
          </CardContent>
        </Card>

        {/* Help Information */}
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20">
          <CardHeader>
            <CardTitle className="text-lg text-blue-900 dark:text-blue-100">
              {CONTEXT.name} Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                • Choose a clear, descriptive name for your {CONTEXT.name}
              </li>
              <li>• Select appropriate colors for text and background</li>
              <li>• Use 6-digit hex codes for color values (e.g., ffffff)</li>
              <li>• Use sort numbers to control the display order</li>
              <li>• Lower sort numbers appear first in lists</li>
              <li>
                • {CONTEXT.name} names must be unique and between 2-100
                characters
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
