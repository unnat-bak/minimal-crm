import type { Person } from "@/lib/types";

interface AssigneeChipProps {
  person: Person;
  compact?: boolean;
}

export function AssigneeChip({ person, compact = false }: AssigneeChipProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center rounded-full border border-border bg-background font-normal text-foreground ${
        compact
          ? "gap-1 px-1.5 py-px text-[11px] leading-4"
          : "gap-1.5 px-2 py-0.5 text-xs"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={person.avatarUrl}
        alt={person.name}
        className={`shrink-0 rounded-full bg-surface-muted ${
          compact ? "h-3.5 w-3.5" : "h-4 w-4"
        }`}
      />
      <span className="truncate">{person.name}</span>
    </span>
  );
}
