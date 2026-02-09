"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Edit, Trash2, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
// import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Data as Category } from "@/types/categories";
import { CategoryActions } from "../_components/CategoryActions";

export const columns: ColumnDef<Category>[] = [
  // {
  //   id: "select",
  //   size: 20,
  //   header: ({ table }) => (
  //     <Checkbox
  //       checked={
  //         table.getIsAllPageRowsSelected() ||
  //         (table.getIsSomePageRowsSelected() && "indeterminate")
  //       }
  //       onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
  //       aria-label="Select all"
  //     />
  //   ),
  //   cell: ({ row }) => (
  //     <Checkbox
  //       checked={row.getIsSelected()}
  //       onCheckedChange={(value) => row.toggleSelected(!!value)}
  //       aria-label="Select row"
  //     />
  //   ),
  //   enableSorting: false,
  //   enableHiding: false,
  // },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Category Name" />
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return <div className="font-medium text-foreground">{name}</div>;
    },
  },
  {
    accessorKey: "isEnabled",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const isEnabled = row.getValue("isEnabled") as boolean;
      return (
        <Badge variant={isEnabled ? "default" : "secondary"}>
          {isEnabled ? "Active" : "Inactive"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "sortNo",
    size: 20,
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Sort Order"
        className="justify-end"
      />
    ),
    cell: ({ row }) => {
      const sortNo = row.getValue("sortNo") as number;
      return <div className="text-right font-medium">{sortNo}</div>;
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created At" />
    ),
    cell: ({ row }) => {
      const createdAt = row.getValue("createdAt") as Date | null;
      if (!createdAt) return <div className="text-muted-foreground">-</div>;

      const formatted = new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(createdAt));

      return <div className="text-sm text-muted-foreground">{formatted}</div>;
    },
  },
  {
    id: "actions",
    size: 20,
    cell: ({ row }) => {
      const category = row.original;
      return <CategoryActions category={category} variant="dropdown" />;
    },
  },
];
