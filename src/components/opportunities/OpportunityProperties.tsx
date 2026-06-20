import { formatDueDate } from "@/lib/format";
import type { Opportunity } from "@/lib/types";
import { AssigneeChip } from "./chips/AssigneeChip";
import { StatusPill } from "./chips/StatusPill";

interface OpportunityPropertiesProps {
  opportunity: Opportunity;
}

export function OpportunityProperties({
  opportunity,
}: OpportunityPropertiesProps) {
  return (
    <div className="space-y-0">
      <PropertyRow icon={<StatusIcon />} label="Status">
        <StatusPill status={opportunity.status} />
      </PropertyRow>
      <PropertyRow icon={<PersonIcon />} label="Assignee">
        <div className="flex flex-wrap gap-1.5">
          {opportunity.assignees.map((person) => (
            <AssigneeChip key={person.id} person={person} />
          ))}
        </div>
      </PropertyRow>
      <PropertyRow icon={<CalendarIcon />} label="Due date">
        <span
          className={
            opportunity.dueDate ? "text-foreground" : "text-muted-foreground"
          }
        >
          {formatDueDate(opportunity.dueDate)}
        </span>
      </PropertyRow>
      <PropertyRow icon={<PaperclipIcon />} label="Description">
        <span className="text-foreground">{opportunity.description}</span>
      </PropertyRow>
    </div>
  );
}

function PropertyRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[36px] items-start gap-3 border-b border-border py-2.5 last:border-b-0">
      <div className="flex w-[140px] shrink-0 items-center gap-2 text-sm text-muted">
        <span className="text-muted-foreground">{icon}</span>
        {label}
      </div>
      <div className="flex-1 text-sm">{children}</div>
    </div>
  );
}

function StatusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle
        cx="7"
        cy="7"
        r="5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M2.5 12.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect
        x="2"
        y="3"
        width="10"
        height="9"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M2 6h10M5 1.5V4M9 1.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M8.5 2.5l-4 4a2 2 0 102.8 2.8l4.5-4.5a3 3 0 00-4.2-4.2l-5 5a4.5 4.5 0 006.4 6.4l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
