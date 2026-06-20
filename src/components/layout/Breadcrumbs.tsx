import Link from "next/link";
import type { BreadcrumbSegment } from "@/lib/navigation";

interface BreadcrumbsProps {
  segments: BreadcrumbSegment[];
}

export function Breadcrumbs({ segments }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      {segments.map((segment, i) => {
        const isLast = i === segments.length - 1;

        return (
          <span key={`${segment.label}-${i}`} className="flex items-center gap-1.5">
            {i > 0 && (
              <span className="text-muted-foreground/60" aria-hidden>
                /
              </span>
            )}
            {segment.href && !isLast ? (
              <Link
                href={segment.href}
                className="text-muted transition-colors hover:text-foreground"
              >
                {segment.label}
              </Link>
            ) : (
              <span
                className={
                  isLast ? "font-medium text-foreground" : "text-muted"
                }
              >
                {segment.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
