"use client";

import { Sidebar } from "./Sidebar";
import { SidebarProvider } from "./SidebarProvider";
import { TopHeader } from "./TopHeader";
import { OpportunitiesProvider } from "@/contexts/OpportunitiesContext";
import { ThemeProvider } from "@/contexts/ThemeProvider";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <ThemeProvider>
      <OpportunitiesProvider>
        <SidebarProvider>
          <div className="flex h-[100dvh] overflow-hidden bg-background">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
              <TopHeader />
              <div className="flex-1 overflow-y-auto">{children}</div>
            </div>
          </div>
        </SidebarProvider>
      </OpportunitiesProvider>
    </ThemeProvider>
  );
}
