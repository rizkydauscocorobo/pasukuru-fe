"use client";

import React, { useState } from "react";
import { FolderOpen, Calendar, User, Eye, EyeOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

import { Data as ItemLabels } from "@/services/item-labels/models";

import Actions from "./Actions";

interface CardProps {
  data: ItemLabels;
  variant?: "default" | "compact" | "detailed";
  showDescription?: boolean;
  className?: string;
  onClick?: () => void;
}

interface IconProps {
  color?: string;
  backgroundColor?: string;
  className?: string;
}

const Icon: React.FC<IconProps> = ({
  color = "000000",
  backgroundColor = "ffffff",
  className,
}) => {
  return (
    <div
      className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center border border-gray-200",
        className
      )}
      style={{
        backgroundColor: `#${backgroundColor}`,
        color: `#${color}`,
      }}
    >
      <FolderOpen className="w-5 h-5" />
    </div>
  );
};

export const CardComponent: React.FC<CardProps> = ({
  data,
  variant = "default",
  showDescription = false,
  className,
  onClick,
}) => {
  const [showActions, setShowActions] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (onClick) {
      onClick();
    } else {
      setShowActions(!showActions);
    }
  };

  const handleClick = onClick || handleCardClick;

  const cardVariants = {
    default: "p-4",
    compact: "p-3",
    detailed: "p-6",
  };

  const titleVariants = {
    default: "text-base",
    compact: "text-sm",
    detailed: "text-lg",
  };

  return (
    <Card
      className={cn(
        "group cursor-pointer transition-all duration-200 ease-in-out",
        "shadow-none hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1",
        "hover:border-primary/20 active:scale-[0.98]",
        "bg-card/50 backdrop-blur-sm rounded-none",
        onClick && "hover:bg-accent/5",
        className
      )}
      onClick={handleClick}
    >
      <CardHeader className={cn("pb-3", cardVariants[variant])}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Icon
              color={data?.color}
              backgroundColor={data?.background_color}
              className={variant === "compact" ? "w-8 h-8" : undefined}
            />
            <div className="flex-1 min-w-0">
              <CardTitle
                className={cn(
                  "font-semibold text-foreground truncate group-hover:text-primary transition-colors",
                  titleVariants[variant]
                )}
              >
                {data?.name}
              </CardTitle>
              {variant === "detailed" && (
                <p className="text-sm text-muted-foreground mt-1">
                  Category ID: {data?.id}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Badge
              variant={data?.isEnabled ? "default" : "secondary"}
              className={cn(
                "text-xs font-medium transition-colors",
                data?.isEnabled
                  ? "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
              )}
            >
              {data?.isEnabled ? (
                <>
                  <Eye className="w-3 h-3 mr-1" />
                  Active
                </>
              ) : (
                <>
                  <EyeOff className="w-3 h-3 mr-1" />
                  Inactive
                </>
              )}
            </Badge>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          className={cn(
            "transition-all duration-300 ease-in-out overflow-hidden",
            showActions
              ? "mt-4 max-h-12 opacity-100 transform translate-y-0"
              : "mt-0 max-h-0 opacity-0 transform -translate-y-2"
          )}
        >
          <Actions
            data={data}
            variant="buttons"
            onActionComplete={() => setShowActions(false)}
          />
        </div>
      </CardHeader>

      {(variant === "detailed" || showDescription) && (
        <CardContent className={cn("pt-0", cardVariants[variant])}>
          <div className="space-y-3">
            {/* {showDescription && (
              <div className="text-sm text-muted-foreground">
                <p>Category description would go here. This is a placeholder for future description field.</p>
              </div>
            )} */}

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>
                    Created:{" "}
                    {data?.createdAt ? formatDate(data?.createdAt) : "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span>Admin: {data?.adminId}</span>
                </div>
                {/* Color Information */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border border-gray-300"
                    style={{
                      backgroundColor: `#${data?.background_color || "ffffff"}`,
                    }}
                  />
                  <span>#{data?.color || "000000"}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default CardComponent;
export type { CardProps };
