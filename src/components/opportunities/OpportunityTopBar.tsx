import { Button } from "@/components/ui/Button";
import { padIndex } from "@/lib/format";

interface OpportunityTopBarProps {
  index: number;
  total: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function OpportunityTopBar({
  index,
  total,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
}: OpportunityTopBarProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-2 text-sm text-muted sm:gap-3">
        <SparkleIcon className="hidden sm:block" />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            className="h-7 w-7 p-0"
            onClick={onPrevious}
            disabled={!canGoPrevious}
            aria-label="Previous opportunity"
          >
            <ChevronUpIcon />
          </Button>
          <Button
            variant="ghost"
            className="h-7 w-7 p-0"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label="Next opportunity"
          >
            <ChevronDownIcon />
          </Button>
        </div>
        <span className="truncate text-xs text-muted-foreground">
          {padIndex(index)} of {padIndex(total - 1)} pages
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <span className="hidden items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted sm:inline-flex">
          <CloudCheckIcon />
          Saved 1 min ago
        </span>
        <Button variant="ghost" className="h-8 w-8 p-0" aria-label="Favorite">
          <StarIcon />
        </Button>
        <Button variant="ghost" className="h-8 w-8 p-0" aria-label="History">
          <ClockIcon />
        </Button>
        <Button variant="ghost" className="h-8 w-8 p-0" aria-label="More">
          <EllipsisIcon />
        </Button>
      </div>
    </div>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path
        d="M8 1.5l1 3.5 3.5 1-3.5 1-1 3.5-1-3.5-3.5-1 3.5-1 1-3.5z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M3.5 9L7 5.5 10.5 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M3.5 5L7 8.5 10.5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloudCheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M10.5 9.5H4a2.5 2.5 0 010-5 3.5 3.5 0 016.8 1.2A2 2 0 0110.5 9.5z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M9 7.5l-1 1-1.5-1.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 2l1.8 3.7 4 0.6-2.9 2.8 0.7 4-3.6-1.9-3.6 1.9 0.7-4L2.2 6.3l4-0.6L8 2z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M8 5v3l2 1.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EllipsisIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="3" cy="8" r="1" fill="currentColor" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
      <circle cx="13" cy="8" r="1" fill="currentColor" />
    </svg>
  );
}
