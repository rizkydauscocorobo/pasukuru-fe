"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

import { Info, Edit, Trash2, Loader2, MoreHorizontal, Eye } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { cn } from "@/lib/utils";

import { useDeleteMutation } from "@/services/members/query";
import { Data } from "@/services/members/models";
import { CONTEXT } from "../_lib/constant";

interface ActionsProps {
  data: Data;
  variant?: "buttons" | "dropdown";
  className?: string;
  onActionComplete?: () => void;
}

export default function Actions({
  data,
  variant = "buttons",
  className,
  onActionComplete,
}: ActionsProps) {
  const router = useRouter();
  const deleteMutation = useDeleteMutation();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleDetailClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    router.push(`${CONTEXT.redirectPath}/${data?.id}`);
    onActionComplete?.();
  };

  const handleEditClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    router.push(`${CONTEXT.redirectPath}/${data?.id}/edit`);
    onActionComplete?.();
  };

  const handleDeleteClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteMutation.mutateAsync(Number(data?.id));
      toast.success("Item label deleted successfully!");
      setIsDeleteDialogOpen(false);
      onActionComplete?.();
    } catch (error) {
      toast.error("Failed to delete item label. Please try again.");
      console.error("Delete item label error:", error);
    }
  };

  const handleCopyId = async () => {
    await navigator.clipboard.writeText(Number(data?.id).toString());
    toast.success("Item label ID copied to clipboard!");
  };

  if (variant === "dropdown") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={handleCopyId}>
            Copy {CONTEXT.name} ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleDetailClick}>
            <Eye className="mr-2 h-4 w-4" />
            View details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleEditClick}>
            <Edit className="mr-2 h-4 w-4" />
            Edit {CONTEXT.name}
          </DropdownMenuItem>
          <AlertDialog
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
          >
            <AlertDialogTrigger asChild>
              <DropdownMenuItem
                className="text-destructive"
                onSelect={(e) => {
                  e.preventDefault();
                  handleDeleteClick();
                }}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete {CONTEXT.name}
              </DropdownMenuItem>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {CONTEXT.name}</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete the {CONTEXT.name} "
                  {data?.email}"? This action cannot be undone and may affect
                  related data?.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="cursor-pointer">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteConfirm}
                  disabled={deleteMutation.isPending}
                  className="bg-destructive hover:bg-destructive/90 cursor-pointer"
                >
                  {deleteMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    `Delete ${CONTEXT.name}`
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  // Buttons variant
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant="outline"
        size="sm"
        onClick={handleDetailClick}
        className="flex-1 h-9 text-xs font-medium hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition-colors"
        aria-label={`View details for ${data?.email}`}
      >
        <Info className="w-3 h-3 mr-1" />
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleEditClick}
        className="flex-1 h-9 text-xs font-medium hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300 transition-colors"
        aria-label={`Edit ${data?.email}`}
      >
        <Edit className="w-3 h-3 mr-1" />
      </Button>

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDeleteClick}
            className="flex-1 h-9 text-xs font-medium hover:bg-red-50 hover:text-red-700 hover:border-red-300 transition-colors"
            aria-label={`Delete ${data?.email}`}
          >
            <Trash2 className="w-3 h-3 mr-1" />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {CONTEXT.name}</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the {CONTEXT.name.toLowerCase()} "
              {data?.email}"? This action cannot be undone and may affect
              related data?.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={deleteMutation.isPending}
              className="bg-destructive hover:bg-destructive/90 cursor-pointer"
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                `Delete ${CONTEXT.name}`
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
