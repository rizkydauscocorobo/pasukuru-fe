"use client";

import { useEffect, useMemo, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { SortingState } from "@tanstack/react-table";
import { Plus, Home, FolderOpen } from "lucide-react";

import { ListView } from "@/components/dashboard/list-view";
import { PageHeader } from "@/components/dashboard/page-header";
import { CardComponent } from "./_components/Card";

import { columns } from "./_hooks/columns";
import { CONTEXT } from "./_lib/constant";
import { useHeaders } from "@/providers/header-provider";

import { useListQuery } from "@/services/shipping-methods/query";
import { useStore as useCategoriesStore } from "@/stores/categories/useStore";

export default function ListPage() {
  const PAGE_TITLE = CONTEXT.name + " Management";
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
  const { data, isLoading, error } = useListQuery({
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

  const listData = data?.data || [];
  const totalPages = data?.totalPages || 0;

  const totalData = data?.totalData || 0;
  const activeData = data?.data?.filter((cat) => cat.isEnabled)?.length || 0;

  // Stats cards data for CategoriesView
  const statsCards = [
    {
      title: "Total " + CONTEXT.name,
      value: totalData,
      className: "text-2xl font-bold",
    },
    {
      title: "Active " + CONTEXT.name,
      value: activeData,
      className: "text-2xl font-bold text-green-600",
    },
    {
      title: "Inactive " + CONTEXT.name,
      value: totalData - activeData,
      className: "text-2xl font-bold text-gray-500",
    },
  ];

  // Memorize the router navigation function to prevent unnecessary re-renders
  const handleCreate = useCallback(() => {
    router.push(CONTEXT.redirectPath + "/create");
  }, [router]);

  const { setHeaders, clearHeaders } = useHeaders();

  // Memoize the custom headers JSX to prevent infinite re-renders
  const customHeaders = useMemo(
    () => (
      <PageHeader
        title={PAGE_TITLE}
        breadcrumbs={[
          { label: "Dashboard", href: "/", icon: Home },
          { label: CONTEXT.name, icon: FolderOpen },
        ]}
        actions={[
          {
            label: "Create " + CONTEXT.name,
            onClick: handleCreate,
            icon: Plus,
          },
        ]}
      />
    ),
    [PAGE_TITLE, handleCreate]
  );

  useEffect(() => {
    setHeaders(customHeaders);

    // Cleanup when component unmounts
    return () => clearHeaders();
  }, [customHeaders, setHeaders, clearHeaders]);

  return (
    <div className="space-y-6">
      <ListView
        data={listData || []}
        statsCards={statsCards}
        isLoading={isLoading}
        error={error}
        onCreateData={handleCreate}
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
        CardComponent={CardComponent}
      />
    </div>
  );
}
