import type {
  ActivityEntry,
  Opportunity,
  OpportunityStatus,
  Person,
} from "./types";

export interface UpdateOpportunityInput {
  title?: string;
  status?: OpportunityStatus;
  assigneeIds?: string[];
  dueDate?: string | null;
  description?: string;
  sourceDocument?: string | null;
}

function createActivity(
  type: ActivityEntry["type"],
  content: string,
): ActivityEntry {
  const now = new Date();
  return {
    id: `act-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: now,
    type,
    content,
  };
}

function buildAssigneeActivity(
  previous: Person[],
  next: Person[],
): ActivityEntry | null {
  const prevIds = new Set(previous.map((p) => p.id));
  const nextIds = new Set(next.map((p) => p.id));

  const added = next.filter((p) => !prevIds.has(p.id));
  const removed = previous.filter((p) => !nextIds.has(p.id));

  if (added.length === 0 && removed.length === 0) return null;

  const parts: string[] = [];
  if (added.length > 0) {
    parts.push(`Added ${added.map((p) => p.name).join(", ")}`);
  }
  if (removed.length > 0) {
    parts.push(`Removed ${removed.map((p) => p.name).join(", ")}`);
  }

  return createActivity("note", `${parts.join(". ")}.`);
}

export function applyOpportunityUpdate(
  current: Opportunity,
  input: UpdateOpportunityInput,
  teamMembers: Person[],
): Opportunity {
  const activities = [...current.activities];
  let next: Opportunity = { ...current };

  if (input.title !== undefined && input.title.trim() !== current.title) {
    next.title = input.title.trim();
    activities.unshift(
      createActivity("note", `Title updated to "${next.title}".`),
    );
  }

  if (input.status !== undefined && input.status !== current.status) {
    next.status = input.status;
    activities.unshift(
      createActivity(
        "status_change",
        `Status changed to ${input.status}.`,
      ),
    );
  }

  if (input.assigneeIds !== undefined) {
    const assignees = teamMembers.filter((person) =>
      input.assigneeIds!.includes(person.id),
    );
    const assigneeActivity = buildAssigneeActivity(current.assignees, assignees);
    next.assignees = assignees;
    if (assigneeActivity) {
      activities.unshift(assigneeActivity);
    }
  }

  if (input.dueDate !== undefined) {
    const parsed =
      input.dueDate === null || input.dueDate === ""
        ? null
        : new Date(`${input.dueDate}T12:00:00`);
    const prevTime = current.dueDate?.getTime() ?? null;
    const nextTime = parsed?.getTime() ?? null;

    if (prevTime !== nextTime) {
      next.dueDate = parsed;
      activities.unshift(
        createActivity(
          "note",
          parsed
            ? `Due date set to ${parsed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}.`
            : "Due date cleared.",
        ),
      );
    }
  }

  if (
    input.description !== undefined &&
    input.description.trim() !== current.description
  ) {
    next.description = input.description.trim();
    activities.unshift(createActivity("note", "Description updated."));
  }

  if (input.sourceDocument !== undefined) {
    const normalized = input.sourceDocument?.trim() || undefined;
    if (normalized !== current.sourceDocument) {
      next.sourceDocument = normalized;
      activities.unshift(
        createActivity(
          "note",
          normalized
            ? `Source document set to ${normalized}.`
            : "Source document removed.",
        ),
      );
    }
  }

  next.activities = activities;
  return next;
}
