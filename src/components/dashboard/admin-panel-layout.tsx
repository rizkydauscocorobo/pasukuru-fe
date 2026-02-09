"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";
import { useHeaders } from "@/providers/header-provider";

interface AdminPanelLayoutProps {
  children: React.ReactNode;
  className?: string;
  headers?: React.ReactNode; // Keep for backward compatibility
}

export const AdminPanelLayout: React.FC<AdminPanelLayoutProps> = ({
  children,
  className,
}) => {
  const { headers: dynamicHeaders } = useHeaders();

  return (
    <div className={cn("min-h-screen bg-background flex relative", className)}>
      <Sidebar />

      {/* Main Content */}
      <main className={cn("transition-all duration-300 ease-in-out grow")}>
        {/* Top padding for mobile menu button */}
        <div className="pt-12 md:pt-0 h-full">
          {dynamicHeaders}
          <div className="p-4 md:p-6 md:pt-3 h-full">{children}</div>
        </div>
      </main>
    </div>
  );
};
