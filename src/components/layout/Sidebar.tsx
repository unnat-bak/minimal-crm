"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  navSections,
  settingsNavItem,
  workspaceName,
} from "@/lib/navigation";
import { PANEL_DURATION_MS } from "@/lib/motion";
import { NavIcon } from "./NavIcon";
import { useSidebar } from "./SidebarProvider";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className="flex h-full shrink-0 flex-col overflow-hidden border-r border-border bg-surface-muted/30 motion-reduce:transition-none"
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
          className={`flex w-full items-center rounded-lg py-1.5 text-left transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-surface-muted ${
            collapsed ? "justify-center px-0" : "gap-2 px-2"
          }`}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-foreground text-xs font-semibold text-background">
            M
          </span>
          {!collapsed && (
            <>
              <span className="flex-1 truncate text-sm font-medium text-foreground">
                {workspaceName}
              </span>
              <SidebarToggleIcon collapsed={collapsed} />
            </>
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-x-hidden overflow-y-auto px-2 py-3">
        {navSections.map((section, sectionIndex) => (
          <div key={section.title ?? sectionIndex} className="mb-4 last:mb-0">
            {section.title && !collapsed && (
              <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {section.title}
              </p>
            )}
            {section.title && collapsed && sectionIndex > 0 && (
              <div className="mb-2 border-t border-border/60" aria-hidden />
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={`flex items-center rounded-lg py-1.5 text-sm transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        collapsed ? "justify-center px-0" : "gap-2.5 px-2"
                      } ${
                        active
                          ? "bg-surface-muted font-medium text-foreground"
                          : "text-muted hover:bg-surface-muted/70 hover:text-foreground"
                      }`}
                    >
                      <NavIcon icon={item.icon} />
                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border px-2 py-3">
        <Link
          href={settingsNavItem.href}
          title={collapsed ? settingsNavItem.label : undefined}
          className={`flex items-center rounded-lg py-1.5 text-sm transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            collapsed ? "justify-center px-0" : "gap-2.5 px-2"
          } ${
            isActive(pathname, settingsNavItem.href)
              ? "bg-surface-muted font-medium text-foreground"
              : "text-muted hover:bg-surface-muted/70 hover:text-foreground"
          }`}
        >
          <NavIcon icon={settingsNavItem.icon} />
          {!collapsed && (
            <span className="truncate">{settingsNavItem.label}</span>
          )}
        </Link>
      </div>
    </aside>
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
