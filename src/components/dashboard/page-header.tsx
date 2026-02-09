"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface PageHeaderAction {
  label: string;
  onClick: () => void;
  icon?: React.ComponentType<{ className?: string }>;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  className?: string;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: PageHeaderAction[];
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
  children?: React.ReactNode;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className }) => {
  if (!items || items.length === 0) return null;

  return (
    <nav
      className={cn("flex items-center space-x-1 text-sm", className)}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const Icon = item.icon;

          return (
            <li key={index} className="flex items-center text-xs">
              {index > 0 && (
                <ChevronRight className="w-3 h-3 text-muted-foreground/60 mx-1 flex-shrink-0" />
              )}

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-muted-foreground/80 hover:text-muted-foreground transition-colors duration-200 hover:underline"
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span
                  className={cn(
                    "flex items-center gap-1",
                    isLast
                      ? "text-muted-foreground font-medium"
                      : "text-muted-foreground/80"
                  )}
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  <span>{item.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  actions = [],
  breadcrumbs,
  className,
  children,
}) => {
  return (
    <>
      <div
        className={cn(
          "bg-primary-dark text-white flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
          "p-4 md:px-6 py-4",
          // description ? "md:py-4" : "md:py-4",
          className
        )}
      >
        <div className="flex flex-col">
          <h1 className={cn("font-bold", description ? "" : "text-xl")}>
            {title}
          </h1>
          {description && (
            <p className="text-white/80 text-xs">{description}</p>
          )}
        </div>

        {(actions.length > 0 || children) && (
          <div className="flex items-center gap-2">
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  onClick={action.onClick}
                  variant={action.variant || "default"}
                  className={cn(
                    "gap-2 bg-white/20 hover:bg-white/30 text-white border-white/30",
                    action.className
                  )}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {action.label}
                </Button>
              );
            })}
            {children}
          </div>
        )}
      </div>

      <div className="p-4 md:p-6 lg:px-6 lg:py-2 mt-1">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb items={breadcrumbs} />
        )}
      </div>
    </>
  );
};

export default PageHeader;
