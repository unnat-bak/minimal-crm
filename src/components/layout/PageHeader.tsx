import { Button } from "@/components/ui/Button";

interface PageHeaderProps {
  title: string;
  description?: string;
  count?: number;
  actions?: React.ReactNode;
}

export function PageHeader({
  title,
  description,
  count,
  actions,
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          {count !== undefined && (
            <span className="rounded-md bg-surface-muted px-2 py-0.5 text-xs font-medium text-muted">
              {count}
            </span>
          )}
        </div>
        {description && (
          <p className="mt-1 text-sm text-muted">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

export function OpportunitiesPageActions() {
  return (
    <>
      <Button variant="outline">
        <FilterIcon />
        Filter
      </Button>
      <Button variant="outline">
        <SortIcon />
        Sort
      </Button>
      <Button variant="primary">
        <PlusIcon />
        New opportunity
      </Button>
    </>
  );
}

function FilterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2 3.5h10M4.5 7h5M6.5 10.5h1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M4 3v8M4 11l-2-2M4 11l2-2M10 11V3M10 3l-2 2M10 3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M7 3v8M3 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
