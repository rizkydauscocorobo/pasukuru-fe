"use client";

import { useEffect, useMemo, useCallback, useState } from "react";
import { useCategoriesQuery } from "@/query/categories.query";
import { useStore as useCategoriesStore } from "@/stores/categories/useStore";
import { columns } from "./_hooks/columns";
import { ListView } from "@/components/dashboard/list-view";
import { Plus, Home, FolderOpen } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { useRouter } from "next/navigation";
import { useHeaders } from "@/providers/header-provider";
import {
  SortingState,
  ColumnFiltersState,
  VisibilityState,
} from "@tanstack/react-table";
import CategoryCard from "./_components/CategoryCard";

export default function CategoriesPage() {
  const PAGE_TITLE = "Categories Management";
  const router = useRouter();

  // Client state from Zustand
  const { searchTerm, setSearchTerm } = useCategoriesStore();
  const [searchKey, setSearchKey] = useState<string>("");

  // DataTable state management
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  // Server data from TanStack Query
  const {
    data: categories,
    isLoading,
    error,
  } = useCategoriesQuery({
    searchFieldName: "name",
    searchQuery: searchKey,
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    orderByField: "",
    orderByDirection: undefined,
  });

  // Debounce searchKey update to avoid excessive API calls
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchKey(searchTerm);
    }, 300);

    // Cleanup timeout on searchTerm change or unmount
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const categoriesData = categories?.data || [];
  const totalPages = categories?.totalPages || 0;

  const totalCategories = categories?.totalData || 0;
  const activeCategories =
    categories?.data?.filter((cat) => cat.isEnabled)?.length || 0;

  // Stats cards data for CategoriesView
  const statsCards = [
    {
      title: "Total Categories",
      value: totalCategories,
      className: "text-2xl font-bold",
    },
    {
      title: "Active Categories",
      value: activeCategories,
      className: "text-2xl font-bold text-green-600",
    },
    {
      title: "Inactive Categories",
      value: totalCategories - activeCategories,
      className: "text-2xl font-bold text-gray-500",
    },
  ];

  // Memorize the router navigation function to prevent unnecessary re-renders
  const handleCreateCategory = useCallback(() => {
    router.push("/categories/create");
  }, [router]);

  const { setHeaders, clearHeaders } = useHeaders();

  // Memoize the custom headers JSX to prevent infinite re-renders
  const customHeaders = useMemo(
    () => (
      <PageHeader
        title={PAGE_TITLE}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: "Categories", icon: FolderOpen },
        ]}
        actions={[
          {
            label: "Create Category",
            onClick: handleCreateCategory,
            icon: Plus,
          },
        ]}
      />
    ),
    [PAGE_TITLE, handleCreateCategory]
  );

  useEffect(() => {
    setHeaders(customHeaders);

    // Cleanup when component unmounts
    return () => clearHeaders();
  }, [customHeaders, setHeaders, clearHeaders]);

  return (
    <div className="space-y-6">
      <ListView
        data={categoriesData || []}
        statsCards={statsCards}
        isLoading={isLoading}
        error={error}
        onCreateData={handleCreateCategory}
        //can be optimized
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        // DataTable props
        columns={columns}
        sorting={sorting}
        onSortingChange={setSorting}
        pagination={pagination}
        onPaginationChange={setPagination}
        totalPages={totalPages}
        onTableStateChange={(state) => {
          console.log("[Categories] Table state changed:", state);
        }}
        enableLogging={true}
        showTable={true}
        CardComponent={CategoryCard}
      />
    </div>
  );
}
