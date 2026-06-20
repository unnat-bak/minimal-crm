import type { Opportunity, OpportunityStatus, Person } from "./types";

export interface CreateOpportunityInput {
  title: string;
  status: OpportunityStatus;
  assigneeIds: string[];
  dueDate: string | null;
  description: string;
}

export function generateOpportunityId(): string {
  return `opp-${Date.now()}`;
}

export function generateReference(existing: Opportunity[]): string {
  const numbers = existing.map((opp) => {
    const match = opp.reference.match(/(\d+)/);
    return match ? Number.parseInt(match[1], 10) : 0;
  });
  const next = (numbers.length > 0 ? Math.max(...numbers) : 0) + 1;
  return `#OP - ${next}`;
}

export function buildOpportunity(
  input: CreateOpportunityInput,
  teamMembers: Person[],
  existing: Opportunity[],
): Opportunity {
  const now = new Date();
  const assignees = teamMembers.filter((person) =>
    input.assigneeIds.includes(person.id),
  );

  return {
    id: generateOpportunityId(),
    title: input.title.trim(),
    reference: generateReference(existing),
    status: input.status,
    assignees,
    dueDate: input.dueDate ? new Date(`${input.dueDate}T12:00:00`) : null,
    description: input.description.trim(),
    createdAt: now,
    activities: [
      {
        id: `act-${now.getTime()}`,
        timestamp: now,
        type: "note",
        content: "Opportunity created.",
      },
    ],
  };
}

export const opportunityStatuses: OpportunityStatus[] = [
  "In Progress",
  "Delayed",
  "Negotiation",
  "Won",
  "Lost",
];
