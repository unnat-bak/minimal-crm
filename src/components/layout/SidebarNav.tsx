"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  navSections,
  settingsNavItem,
} from "@/lib/navigation";
import { NavIcon } from "./NavIcon";
import { useSidebar } from "./SidebarProvider";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface SidebarNavProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function SidebarNav({ collapsed = false, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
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
                      onClick={onNavigate}
                      className={`flex min-h-11 items-center rounded-lg text-sm transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        collapsed ? "justify-center px-0" : "gap-2.5 px-3"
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
          onClick={onNavigate}
          className={`flex min-h-11 items-center rounded-lg text-sm transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            collapsed ? "justify-center px-0" : "gap-2.5 px-3"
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
    </div>
  );
}
