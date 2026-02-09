"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import Actions from "../_components/Actions";

import { Data } from "@/services/agents/models";

export const columns: ColumnDef<Data>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return <div className="font-medium text-foreground">{name}</div>;
    },
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
    cell: ({ row }) => {
      const email = row.getValue("email") as string;
      return <div className="font-medium text-foreground">{email}</div>;
    },
  },
  {
    accessorKey: "statusTypeId",
    header: ({ column }: any) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }: any) => {
      const statusTypeId = row.getValue("statusTypeId") as number;
      const getStatusInfo = (id: number) => {
        switch (id) {
          case 1:
            return { variant: "default" as const, label: "Active" };
          case 2:
            return { variant: "secondary" as const, label: "Inactive" };
          case 3:
            return { variant: "outline" as const, label: "Invited" };
          default:
            return { variant: "secondary" as const, label: "Unknown" };
        }
      };
      const statusInfo = getStatusInfo(statusTypeId);
      return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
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
