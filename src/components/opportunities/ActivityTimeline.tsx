import { formatTime } from "@/lib/format";
import type { ActivityEntry } from "@/lib/types";

interface ActivityTimelineProps {
  activities: ActivityEntry[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  if (activities.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No activity yet.</p>
    );
  }

  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-foreground">Today</h3>
      <div className="space-y-6">
        {activities.map((activity) => (
          <ActivityItem key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
}

function ActivityItem({ activity }: { activity: ActivityEntry }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
      <span className="w-auto shrink-0 pt-0.5 text-xs text-muted-foreground sm:w-16">
        {formatTime(activity.timestamp)}
      </span>
      <div className="flex min-w-0 flex-1 gap-3">
        <ActivityIcon type={activity.type} />
        <div className="min-w-0 flex-1 space-y-2">
          <ActivityContent activity={activity} />
          {activity.meetingCard && (
            <MeetingCard card={activity.meetingCard} />
          )}
        </div>
      </div>
    </div>
  );
}

function ActivityIcon({ type }: { type: ActivityEntry["type"] }) {
  switch (type) {
    case "meeting":
      return (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-foreground">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path
              d="M7 3v8M3 7h8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "task_assigned":
      return (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--activity-task-bg)] text-[var(--activity-task-text)]">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <rect
              x="3"
              y="2"
              width="8"
              height="10"
              rx="1"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path d="M5 5h4M5 7.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      );
    case "status_change":
      return (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--status-in-progress-bg)] text-[var(--status-in-progress-text)]">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <circle cx="7" cy="7" r="4" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          </svg>
        </div>
      );
    case "note":
      return (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-muted">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M4 4h6M4 7h6M4 10h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

function ActivityContent({ activity }: { activity: ActivityEntry }) {
  if (activity.type === "task_assigned" && activity.taskTitle && activity.taskAssignee) {
    return (
      <p className="text-sm text-foreground">
        Assigned task <strong>{activity.taskTitle}</strong> to{" "}
        <InlineAvatar person={activity.taskAssignee} />
      </p>
    );
  }

  if (activity.boldPhrases && activity.boldPhrases.length > 0) {
    let content = activity.content;
    const parts: React.ReactNode[] = [];
    activity.boldPhrases.forEach((phrase, i) => {
      const idx = content.indexOf(phrase);
      if (idx >= 0) {
        if (idx > 0) parts.push(content.slice(0, idx));
        parts.push(<strong key={i}>{phrase}</strong>);
        content = content.slice(idx + phrase.length);
      }
    });
    if (content) parts.push(content);
    return <p className="text-sm text-foreground">{parts}</p>;
  }

  return <p className="text-sm text-foreground">{activity.content}</p>;
}

function InlineAvatar({ person }: { person: { name: string; avatarUrl: string } }) {
  return (
    <span className="inline-flex items-center gap-1 font-normal">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={person.avatarUrl}
        alt={person.name}
        className="inline h-4 w-4 rounded-full"
      />
      {person.name}
    </span>
  );
}

function MeetingCard({
  card,
}: {
  card: NonNullable<ActivityEntry["meetingCard"]>;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-muted/30 px-3 py-2.5">
      <p className="text-sm text-foreground">
        {card.timeRange} meeting with{" "}
        <InlineAvatar person={card.person} />
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        ID: {card.referenceId} | Due to: {card.dueLabel}
      </p>
    </div>
  );
}
