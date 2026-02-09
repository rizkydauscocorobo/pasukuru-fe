"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Data } from "@/services/item-labels/models";
import Actions from "../_components/Actions";

export const columns: ColumnDef<Data>[] = [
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
    accessorKey: "color",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Color" />
    ),
    cell: ({ row }) => {
      const color = row.getValue("color") as string;
      const backgroundColor = row.getValue("background_color") as string;
      return (
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded border border-gray-300 flex-shrink-0"
            style={{
              backgroundColor: `#${backgroundColor || "ffffff"}`,
              color: `#${color || "000000"}`,
            }}
          />
          <span className="text-xs font-mono">#{color}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "background_color",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Background" />
    ),
    cell: ({ row }) => {
      const backgroundColor = row.getValue("background_color") as string;
      return (
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded border border-gray-300 flex-shrink-0"
            style={{ backgroundColor: `#${backgroundColor || "ffffff"}` }}
          />
          <span className="text-xs font-mono">#{backgroundColor}</span>
        </div>
      );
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
      const data = row.original;
      return <Actions data={data} variant="dropdown" />;
    },
  },
];
