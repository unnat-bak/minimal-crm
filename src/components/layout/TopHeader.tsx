"use client";

import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getOpportunityById } from "@/lib/opportunities";
import { getBreadcrumbs } from "@/lib/navigation";
import { Breadcrumbs } from "./Breadcrumbs";
import { useSidebar } from "./SidebarProvider";

function TopHeaderContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { collapsed, toggle } = useSidebar();
  const selectedId = searchParams.get("id");
  const opportunity = selectedId ? getOpportunityById(selectedId) : undefined;
  const opportunityTitle = opportunity
    ? `${opportunity.title} - ${opportunity.reference}`
    : undefined;

  const segments = getBreadcrumbs(pathname, opportunityTitle);

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-background px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-surface-muted hover:text-foreground"
        >
          <PanelToggleIcon />
        </button>
        <Breadcrumbs segments={segments} />
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden sm:block">
          <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search..."
            className="h-8 w-52 rounded-lg border border-border bg-surface-muted/50 pl-8 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20"
          />
        </div>
        <HeaderIconButton label="Notifications">
          <BellIcon />
        </HeaderIconButton>
        <HeaderIconButton label="Help">
          <HelpIcon />
        </HeaderIconButton>
        <button
          type="button"
          className="ml-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
          aria-label="Account"
        >
          U
        </button>
      </div>
    </header>
  );
}

export function TopHeader() {
  return (
    <Suspense
      fallback={
        <header className="flex h-12 shrink-0 items-center border-b border-border bg-background px-6">
          <div className="h-4 w-32 animate-pulse rounded bg-surface-muted" />
        </header>
      }
    >
      <TopHeaderContent />
    </Suspense>
  );
}

function HeaderIconButton({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
    >
      {children}
    </button>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
      <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 2a4 4 0 00-4 4v2.5L3 10.5h10l-1-2V6a4 4 0 00-4-4z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M6.5 12.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M6.2 6.2a2 2 0 113.3 1.5c-.8.5-1 1-1 1.8V10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="12" r="0.75" fill="currentColor" />
    </svg>
  );
}

function PanelToggleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect
        x="2.5"
        y="3.5"
        width="11"
        height="9"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6 3.5v9"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
