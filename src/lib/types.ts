export type OpportunityStatus =
  | "Delayed"
  | "In Progress"
  | "Negotiation"
  | "Won"
  | "Lost";

export interface Person {
  id: string;
  name: string;
  avatarUrl: string;
}

export type ActivityType =
  | "meeting"
  | "task_assigned"
  | "note"
  | "status_change";

export interface ActivityEntry {
  id: string;
  timestamp: Date;
  type: ActivityType;
  content: string;
  boldPhrases?: string[];
  meetingCard?: {
    timeRange: string;
    person: Person;
    referenceId: string;
    dueLabel: string;
  };
  taskAssignee?: Person;
  taskTitle?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  reference: string;
  status: OpportunityStatus;
  assignees: Person[];
  dueDate: Date | null;
  description: string;
  createdAt: Date;
  sourceDocument?: string;
  activities: ActivityEntry[];
}

export type OpportunityTab = "activity" | "tasks" | "descriptions";
