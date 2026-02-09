"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useAuth } from "@/utils/auth-utils-client";
import {
  Settings,
  LogOut,
  UserCircle,
  Bell,
  HelpCircle,
} from "lucide-react";

interface UserProfilePopoverProps {
  isCollapsed: boolean;
  className?: string;
}

export const UserProfilePopover: React.FC<UserProfilePopoverProps> = ({
  isCollapsed,
  className,
}) => {
  const { user, logout } = useAuth();

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const menuItems = [
    {
      icon: UserCircle,
      label: "Profile",
      onClick: () => {
        // Navigate to profile page
        window.location.href = "/dashboard/profile";
      },
    },
    {
      icon: Settings,
      label: "Settings",
      onClick: () => {
        // Navigate to settings page
        window.location.href = "/dashboard/settings";
      },
    },
    {
      icon: Bell,
      label: "Notifications",
      onClick: () => {
        // Navigate to notifications page
        window.location.href = "/dashboard/notifications";
      },
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      onClick: () => {
        // Navigate to help page
        window.location.href = "/dashboard/help";
      },
    },
  ];

  const userInitial = user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U";
  const userName = user?.name || "User Name";
  const userEmail = user?.email || "user@example.com";

  return (
    <div className={cn("p-2 border-t border-border", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              "w-full h-auto p-2 pr-4 justify-start hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
              isCollapsed && "justify-center"
            )}
            aria-label="User profile menu"
          >
            <div
              className={cn(
                "flex items-center gap-3 w-full",
                isCollapsed && "justify-center"
              )}
            >
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-muted-foreground text-sm font-medium">
                  {userInitial}
                </span>
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-sm font-medium text-sidebar-foreground truncate">
                    {userName}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {userEmail}
                  </p>
                </div>
              )}
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-64 p-2"
          align="end"
          side="top"
          sideOffset={8}
        >
          {/* User Info Header */}
          <div className="flex items-center gap-3 p-3 border-b border-border mb-2">
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
              <span className="text-muted-foreground font-medium">
                {userInitial}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {userName}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {userEmail}
              </p>
            </div>
          </div>

          {/* Menu Items */}
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start h-9 px-3 text-sm font-normal hover:bg-accent hover:text-accent-foreground"
                onClick={item.onClick}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-border my-2" />

          {/* Sign Out Button */}
          <Button
            variant="ghost"
            className="w-full justify-start h-9 px-3 text-sm font-normal text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Sign Out
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
};