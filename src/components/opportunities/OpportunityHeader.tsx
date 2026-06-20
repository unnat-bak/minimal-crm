import { Button } from "@/components/ui/Button";
import { formatCreatedAt } from "@/lib/format";
import type { Opportunity } from "@/lib/types";

interface OpportunityHeaderProps {
  opportunity: Opportunity;
}

export function OpportunityHeader({ opportunity }: OpportunityHeaderProps) {
  const metaParts = [
    `Created at ${formatCreatedAt(opportunity.createdAt)}`,
    opportunity.sourceDocument,
  ].filter(Boolean);

  return (
    <div className="px-6 pb-4 pt-5">
      <p className="mb-2 text-xs text-muted-foreground">
        {metaParts.join(" | ")}
      </p>
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-2xl font-semibold leading-tight text-foreground">
          {opportunity.title} - {opportunity.reference}
        </h1>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline">
            <GearIcon />
            Properties
          </Button>
          <Button variant="primary">
            <ShareIcon />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}

function GearIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M7 1.5v1.5M7 11v1.5M1.5 7H3M11 7h1.5M3.05 3.05l1.06 1.06M9.89 9.89l1.06 1.06M3.05 10.95l1.06-1.06M9.89 4.11l1.06-1.06"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M7 9V3M7 3L5 5M7 3l2 2M3 11h8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
