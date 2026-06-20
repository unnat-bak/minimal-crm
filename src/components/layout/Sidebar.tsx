"use client";

import { useEffect } from "react";
import { PANEL_DURATION_MS } from "@/lib/motion";
import { SidebarNav } from "./SidebarNav";
import { useSidebar } from "./SidebarProvider";

export function Sidebar() {
  const { collapsed, mobileOpen, isMobile, toggle, closeMobile } = useSidebar();

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMobile();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, closeMobile]);

  return (
    <>
      <aside
        className="hidden h-full shrink-0 flex-col overflow-hidden border-r border-border bg-surface-muted/30 motion-reduce:transition-none md:flex"
        style={{
          width: collapsed ? 52 : 240,
          transition: `width ${PANEL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        <div className="border-b border-border px-3 py-3">
          <button
            type="button"
            onClick={toggle}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`flex w-full min-h-10 items-center rounded-lg py-1.5 text-left transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-surface-muted ${
              collapsed ? "justify-center px-0" : "gap-2 px-2"
            }`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-foreground text-xs font-semibold text-background">
              M
            </span>
            {!collapsed && (
              <>
                <span className="flex-1 truncate text-sm font-medium text-foreground">
                  Minimal CRM
                </span>
                <SidebarToggleIcon collapsed={collapsed} />
              </>
            )}
          </button>
        </div>
        <SidebarNav collapsed={collapsed} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0"
            style={{ backgroundColor: "var(--overlay)" }}
            onClick={closeMobile}
          />
          <aside
            className="relative z-10 flex h-full w-[min(280px,85vw)] flex-col overflow-hidden border-r border-border bg-background shadow-xl"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-sm font-medium text-foreground">Menu</span>
              <button
                type="button"
                onClick={closeMobile}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-surface-muted hover:text-foreground"
              >
                <CloseIcon />
              </button>
            </div>
            <SidebarNav onNavigate={closeMobile} />
          </aside>
        </div>
      )}
    </>
  );
}

function SidebarToggleIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className={`shrink-0 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        collapsed ? "rotate-180" : ""
      }`}
    >
      <path
        d="M9 2.5L4.5 7 9 11.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M5 5l8 8M13 5l-8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
