"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/hooks/use-sidebar";
import { UserProfilePopover } from "./user-profile-popover";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Users,
  Settings,
  BarChart3,
  FileText,
  Menu,
  X,
  UserCheck,
  Mail,
  UsersRound,
  Crown,
  Truck,
  FolderOpen,
  Tag,
  Package,
  ShoppingCart,
  TrendingUp,
  Files,
  Network,
  Gift,
  Globe,
  CreditCard,
} from "lucide-react";
import Image from "next/image";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface SidebarProps {
  className?: string;
  children?: React.ReactNode;
}

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  href?: string;
  isActive?: boolean;
  isCollapsed?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon: Icon,
  label,
  href = "#",
  isCollapsed = false,
  onClick,
}) => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = React.useMemo(() => {
    if (href === "/" && pathname === "/") {
      return true;
    }
    if (href !== "/" && pathname.startsWith(href)) {
      return true;
    }
    return false;
  }, [href, pathname]);

  const onRedirect = () => {
    router.push(href);
    onClick?.();
  };

  return (
    <Button
      onClick={onRedirect}
      className={cn(
        "flex justify-start items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative w-full",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        isActive &&
          "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground",
        isCollapsed && "justify-center px-2 overflow-x-hidden"
      )}
      title={isCollapsed ? label : undefined}
      aria-label={label}
      variant={"ghost"}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      {!isCollapsed && (
        <span className="font-medium text-sm truncate">{label}</span>
      )}
      {isCollapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
          {label}
        </div>
      )}
    </Button>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ className, children }) => {
  const {
    isCollapsed,
    isMobileOpen,
    toggleCollapsed,
    toggleMobile,
    closeMobile,
  } = useSidebar();

  const sidebarItems = [
    { icon: Home, label: "Dashboard", href: "/" },
    { icon: Users, label: "Users", href: "/users" },
    { icon: UserCheck, label: "Agents", href: "/agents" },
    { icon: Mail, label: "User Email", href: "/dashboard/user-email" },
    { icon: UsersRound, label: "User Group", href: "/user-groups" },
    { icon: Crown, label: "Member", href: "/members" },
    {
      icon: Truck,
      label: "Shipping Methods",
      href: "/shipping-methods",
    },
    { icon: FolderOpen, label: "Categories", href: "/categories" },
    { icon: Tag, label: "Item Labels", href: "/item-labels" },
    { icon: Package, label: "Products", href: "/dashboard/products" },
    { icon: ShoppingCart, label: "Orders", href: "/dashboard/orders" },
    {
      icon: TrendingUp,
      label: "Order Progress",
      href: "/dashboard/order-progress",
    },
    { icon: Files, label: "Files", href: "/dashboard/files" },
    { icon: Network, label: "Agent Network", href: "/dashboard/agent-network" },
    { icon: Gift, label: "Agent Rewards", href: "/dashboard/agent-rewards" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    { icon: Globe, label: "Landing Page", href: "/dashboard/landing-page" },
    {
      icon: CreditCard,
      label: "User Transaction",
      href: "/dashboard/user-transaction",
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={toggleMobile}
        aria-label="Toggle mobile menu"
      >
        {isMobileOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => closeMobile()}
        />
      )}

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-border transition-all duration-300 ease-in-out hide-scrollbar",
          "flex flex-col shrink-0",
          // Desktop styles
          "hidden md:flex",
          isCollapsed ? "w-20" : "w-64",
          // Mobile styles
          "md:relative md:z-auto",
          isMobileOpen && "flex w-64",
          className
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Image
                src="/logo/logo-icon.svg"
                alt="Passukuru Logo"
                width={120}
                height={52}
                className="h-8 w-auto"
              />
              <span className="font-semibold text-sidebar-foreground">
                Passukuru
              </span>
            </div>
          )}

          {/* Desktop Toggle Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleCollapsed}
            className="hidden md:flex h-8 w-8 p-0"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>

          {/* Mobile Close Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => closeMobile()}
            className="md:hidden h-8 w-8 p-0"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {sidebarItems.map((item, index) => (
            <SidebarItem
              key={index}
              icon={item.icon}
              label={item.label}
              href={item.href}
              isCollapsed={isCollapsed}
              onClick={() => closeMobile()}
            />
          ))}
        </nav>

        {/* Footer */}
        <UserProfilePopover isCollapsed={isCollapsed} />
      </aside>
    </>
  );
};
