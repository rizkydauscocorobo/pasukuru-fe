"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  Table as ReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState, useEffect, useCallback } from "react";
import { DataTablePagination } from "./data-table-pagination";

export interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  onSortingChange?: (sorting: SortingState) => void;
  onPaginationChange?: (pagination: {
    pageIndex: number;
    pageSize: number;
  }) => void;
  onTableStateChange?: (tableState: {
    sorting: SortingState;
    pagination: { pageIndex: number; pageSize: number };
  }) => void;
  onTableReady?: (table: ReactTable<TData>) => void;
  enableLogging?: boolean;
  // External state props for controlled components
  sorting?: SortingState;
  pagination?: { pageIndex: number; pageSize: number };
  // Pagination metadata
  totalPages?: number;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  onSortingChange: externalOnSortingChange,
  onPaginationChange: externalOnPaginationChange,
  onTableStateChange,
  onTableReady,
  enableLogging = false,
  // External state props
  sorting: externalSorting,
  pagination: externalPagination,
  // Pagination metadata
  totalPages,
}: DataTableProps<TData, TValue>) {
  // Internal state (used when external state is not provided)
  const [internalSorting, setInternalSorting] = useState<SortingState>([]);
  const [internalPagination, setInternalPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  // Use external state if provided, otherwise use internal state
  const sorting = externalSorting ?? internalSorting;
  const pagination = externalPagination ?? internalPagination;

  // Enhanced state setters with logging and callbacks
  const handleSortingChange = useCallback(
    (updaterOrValue: SortingState | ((old: SortingState) => SortingState)) => {
      const setter = externalSorting
        ? externalOnSortingChange
        : setInternalSorting;

      if (setter) {
        const newValue =
          typeof updaterOrValue === "function"
            ? updaterOrValue(sorting)
            : updaterOrValue;

        if (enableLogging) {
          console.log("[DataTable] Sorting changed:", {
            from: sorting,
            to: newValue,
          });
        }

        if (externalSorting) {
          externalOnSortingChange?.(newValue);
        } else {
          setInternalSorting(newValue);
        }
      }
    },
    [externalSorting, externalOnSortingChange, sorting, enableLogging]
  );

  const handlePaginationChange = useCallback(
    (
      updaterOrValue:
        | { pageIndex: number; pageSize: number }
        | ((old: { pageIndex: number; pageSize: number }) => {
            pageIndex: number;
            pageSize: number;
          })
    ) => {
      const newValue =
        typeof updaterOrValue === "function"
          ? updaterOrValue(pagination)
          : updaterOrValue;

      if (enableLogging) {
        console.log("[DataTable] Pagination changed:", {
          from: pagination,
          to: newValue,
        });
      }

      if (externalPagination) {
        externalOnPaginationChange?.(newValue);
      } else {
        setInternalPagination(newValue);
      }
    },
    [externalPagination, externalOnPaginationChange, pagination, enableLogging]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: handleSortingChange,
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: handlePaginationChange,
    // Configure manual pagination when totalPages is provided
    manualPagination: totalPages !== undefined,
    pageCount: totalPages ?? -1,
    state: {
      sorting,
      pagination,
    },
  });

  // Notify parent when table is ready
  // useEffect(() => {
  //   onTableReady?.(table);

  //   if (enableLogging) {
  //     console.log("[DataTable] Table instance ready:", table);
  //   }
  // }, [table, onTableReady, enableLogging]);

  // Monitor and broadcast complete table state changes
  useEffect(() => {
    const tableState = {
      sorting,
      pagination,
    };

    onTableStateChange?.(tableState);

    if (enableLogging) {
      console.log("[DataTable] Complete state update:", tableState);
    }
  }, [sorting, pagination, onTableStateChange, enableLogging]);

  return (
    <>
      <section className="overflow-hidden border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      style={{ width: `${header.getSize()}px` }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{ width: `${cell.column.getSize()}px` }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </section>

      <DataTablePagination table={table} totalPages={totalPages} />
    </>
  );
}
