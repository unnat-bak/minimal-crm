import Link from "next/link";
import type { BreadcrumbSegment } from "@/lib/navigation";

interface BreadcrumbsProps {
  segments: BreadcrumbSegment[];
  compact?: boolean;
}

export function Breadcrumbs({ segments, compact = false }: BreadcrumbsProps) {
  if (segments.length === 0) return null;

  const visibleSegments = compact ? segments.slice(-1) : segments;

  return (
    <nav
      aria-label="Breadcrumb"
      className="min-w-0 overflow-hidden text-sm"
    >
      {compact ? (
        <span className="block truncate font-medium text-foreground">
          {visibleSegments[visibleSegments.length - 1]?.label}
        </span>
      ) : (
        <div className="flex items-center gap-1.5 overflow-hidden">
          {visibleSegments.map((segment, i) => {
            const isLast = i === visibleSegments.length - 1;

            return (
              <span
                key={`${segment.label}-${i}`}
                className="flex min-w-0 items-center gap-1.5"
              >
                {i > 0 && (
                  <span className="shrink-0 text-muted-foreground/60" aria-hidden>
                    /
                  </span>
                )}
                {segment.href && !isLast ? (
                  <Link
                    href={segment.href}
                    className="truncate text-muted transition-colors hover:text-foreground"
                  >
                    {segment.label}
                  </Link>
                ) : (
                  <span
                    className={`truncate ${
                      isLast ? "font-medium text-foreground" : "text-muted"
                    }`}
                  >
                    {segment.label}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      )}
    </nav>
  );
}
