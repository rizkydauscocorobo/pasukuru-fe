"use client";

import { useState } from "react";
import { Data as Category } from "@/types/categories";
import CategoryCard from "@/app/(dashboard)/categories/_components/CategoryCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable, DataTableProps } from "@/components/ui/data-table";
import { Search, Plus, Grid, List, Table } from "lucide-react";
import { cn, generateUUID } from "@/lib/utils";

interface StatsCard {
  title: string;
  value: number;
  className: string;
}

interface ListViewProps<TData> extends DataTableProps<TData, any> {
  data: TData[];
  statsCards?: StatsCard[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  isLoading?: boolean;
  error?: any;
  onCreateData?: () => void;
  searchPlaceholder?: string;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
  createButtonText?: string;
  showStats?: boolean;
  showTable?: boolean;
  CardComponent?: React.ComponentType<any>;
}

export function ListView<TData>({
  data,
  statsCards = [],
  searchTerm,
  onSearchChange,
  isLoading = false,
  error = null,
  onCreateData,
  searchPlaceholder = "Search categories...",
  emptyStateTitle = "No categories found",
  emptyStateDescription,
  createButtonText = "Create Your First Category",
  showStats = true,
  // DataTable props
  columns,
  sorting,
  onSortingChange,
  pagination,
  onPaginationChange,
  totalPages,
  onTableStateChange,
  enableLogging = false,
  showTable = true,
  CardComponent = CategoryCard,
}: ListViewProps<TData>) {
  // Local state for view mode
  const [viewMode, setViewMode] = useState<"grid" | "list" | "table">("grid");
  const [cardVariant, setCardVariant] = useState<
    "default" | "compact" | "detailed"
  >("default");

  const getEmptyStateDescription = () => {
    if (emptyStateDescription) {
      return emptyStateDescription;
    }
    return searchTerm
      ? `No categories match "${searchTerm}". Try adjusting your search.`
      : "Get started by creating your first category.";
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] h-full">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="max-w-md mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-destructive">Error Loading Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            There was an error loading the data. Please try again later.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      {showStats && statsCards && statsCards.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3">
          {statsCards.map((card, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={card.className}>{card.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Search and Filter Section */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="pl-10"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center border">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
                {showTable && columns && (
                  <Button
                    variant={viewMode === "table" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("table")}
                  >
                    <Table className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <Select
                value={cardVariant}
                onValueChange={(value: "default" | "compact" | "detailed") =>
                  setCardVariant(value)
                }
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select view" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default View</SelectItem>
                  <SelectItem value="compact">Compact View</SelectItem>
                  <SelectItem value="detailed">Detailed View</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories Grid/List/Table */}
      {data && data.length > 0 ? (
        viewMode === "table" && showTable && columns ? (
          <DataTable
            columns={columns}
            data={data}
            sorting={sorting}
            onSortingChange={onSortingChange}
            pagination={pagination}
            onPaginationChange={onPaginationChange}
            totalPages={totalPages}
            onTableStateChange={onTableStateChange}
            enableLogging={enableLogging}
          />
        ) : (
          <div
            className={cn(
              "gap-2",
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "flex flex-col"
            )}
          >
            {data.map((value: TData) => (
              <CardComponent
                key={JSON.stringify(value)}
                data={value}
                variant={cardVariant}
                showDescription={cardVariant === "detailed"}
                className={viewMode === "list" ? "max-w-none" : ""}
              />
            ))}
          </div>
        )
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{emptyStateTitle}</h3>
                <p className="text-muted-foreground">
                  {getEmptyStateDescription()}
                </p>
              </div>
              {onCreateData && (
                <Button onClick={onCreateData} className="gap-2">
                  <Plus className="w-4 h-4" />
                  {createButtonText}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
