"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Data } from "@/services/shipping-methods/models";
import Actions from "../_components/Actions";

export const columns: ColumnDef<Data>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Shipping Method Name" />
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return <div className="font-medium text-foreground">{name}</div>;
    },
  },
  {
    accessorKey: "variations",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Variations" />
    ),
    cell: ({ row }) => {
      const variations = row.getValue("variations") as Array<{
        name: string;
        price: number;
      }>;
      if (!variations || variations.length === 0) {
        return <div className="text-muted-foreground">No variations</div>;
      }

      return (
        <div className="space-y-1 max-w-[250px]">
          {variations.slice(0, 2).map((variation, index) => (
            <div
              key={index}
              className="flex justify-between items-center text-sm"
            >
              <span className="truncate mr-2">{variation.name}</span>
              <Badge variant="outline" className="text-xs">
                ¥{variation.price.toLocaleString()}
              </Badge>
            </div>
          ))}
          {variations.length > 2 && (
            <div className="text-xs text-muted-foreground">
              +{variations.length - 2} more
            </div>
          )}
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
