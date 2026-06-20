import type { OpportunityStatus } from "@/lib/types";

const statusStyles: Record<
  OpportunityStatus,
  { bg: string; text: string; dot: string }
> = {
  Delayed: {
    bg: "bg-[var(--status-delayed-bg)]",
    text: "text-[var(--status-delayed-text)]",
    dot: "bg-[var(--status-delayed-text)]",
  },
  "In Progress": {
    bg: "bg-[var(--status-in-progress-bg)]",
    text: "text-[var(--status-in-progress-text)]",
    dot: "bg-[var(--status-in-progress-text)]",
  },
  Negotiation: {
    bg: "bg-[var(--status-negotiation-bg)]",
    text: "text-[var(--status-negotiation-text)]",
    dot: "bg-[var(--status-negotiation-text)]",
  },
  Won: {
    bg: "bg-[var(--status-won-bg)]",
    text: "text-[var(--status-won-text)]",
    dot: "bg-[var(--status-won-text)]",
  },
  Lost: {
    bg: "bg-[var(--status-lost-bg)]",
    text: "text-[var(--status-lost-text)]",
    dot: "bg-[var(--status-lost-text)]",
  },
};

interface StatusPillProps {
  status: OpportunityStatus;
  compact?: boolean;
}

export function StatusPill({ status, compact = false }: StatusPillProps) {
  const styles = statusStyles[status];

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1 rounded-full font-normal ${styles.bg} ${styles.text} ${
        compact
          ? "px-1.5 py-px text-[11px] leading-4"
          : "gap-1.5 px-2.5 py-0.5 text-xs font-medium"
      }`}
    >
      <span
        className={`shrink-0 rounded-full ${styles.dot} ${
          compact ? "h-1 w-1" : "h-1.5 w-1.5"
        }`}
      />
      <span className="truncate">{status}</span>
    </span>
  );
}
