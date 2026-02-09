"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import Actions from "../_components/Actions";

import { Data } from "@/services/user-groups/models";

export const columns: ColumnDef<Data>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="User Groups Name" />
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return <div className="font-medium text-foreground">{name}</div>;
    },
  },
  {
    accessorKey: "about",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="About" />
    ),
    cell: ({ row }) => {
      const about = row.getValue("about") as string;
      return <div className="font-medium text-foreground">{about}</div>;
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
