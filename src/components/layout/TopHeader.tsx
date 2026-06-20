"use client";

import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getBreadcrumbs } from "@/lib/navigation";
import { Breadcrumbs } from "./Breadcrumbs";
import { useSidebar } from "./SidebarProvider";
import { useOpportunities } from "@/contexts/OpportunitiesContext";

function TopHeaderContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isMobile, toggle } = useSidebar();
  const { getOpportunityById } = useOpportunities();
  const selectedId = searchParams.get("id");
  const opportunity = selectedId ? getOpportunityById(selectedId) : undefined;
  const opportunityTitle = opportunity
    ? `${opportunity.title} - ${opportunity.reference}`
    : undefined;

  const segments = getBreadcrumbs(pathname, opportunityTitle);

  return (
    <header
      className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-background px-3 sm:px-6"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={isMobile ? "Open navigation menu" : "Toggle sidebar"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-surface-muted hover:text-foreground md:h-8 md:w-8"
        >
          {isMobile ? <MenuIcon /> : <PanelToggleIcon />}
        </button>
        <Breadcrumbs segments={segments} compact={isMobile} />
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <div className="relative hidden lg:block">
          <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search..."
            className="h-8 w-52 rounded-lg border border-border bg-surface-muted/50 pl-8 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20"
          />
        </div>
        <HeaderIconButton label="Search" className="lg:hidden">
          <SearchIcon />
        </HeaderIconButton>
        <HeaderIconButton label="Notifications" className="hidden sm:flex">
          <BellIcon />
        </HeaderIconButton>
        <HeaderIconButton label="Help" className="hidden md:flex">
          <HelpIcon />
        </HeaderIconButton>
        <button
          type="button"
          className="ml-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground sm:ml-1"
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
        <header className="flex h-12 shrink-0 items-center border-b border-border bg-background px-4 sm:px-6">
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
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-foreground sm:h-8 sm:w-8 ${className}`}
    >
      {children}
    </button>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3 5h12M3 9h12M3 13h12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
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
      <path d="M6 3.5v9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
