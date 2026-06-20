"use client";

import { useState } from "react";
import { useOpportunities } from "@/contexts/OpportunitiesContext";
import { formatDueDate, toDateInputValue } from "@/lib/format";
import { opportunityStatuses } from "@/lib/create-opportunity";
import type { Opportunity, OpportunityStatus } from "@/lib/types";
import { AssigneeChip } from "./chips/AssigneeChip";
import { StatusPill } from "./chips/StatusPill";
import {
  CalendarIcon,
  PaperclipIcon,
  PersonIcon,
  PropertyInput,
  PropertyRow,
  PropertyTextarea,
  StatusIcon,
  useAutoFocus,
} from "./PropertyRow";

type EditingField = "status" | "assignee" | "dueDate" | "description" | null;

interface OpportunityPropertiesProps {
  opportunity: Opportunity;
}

export function OpportunityProperties({
  opportunity,
}: OpportunityPropertiesProps) {
  const { updateOpportunity, teamMembers } = useOpportunities();
  const [editing, setEditing] = useState<EditingField>(null);

  function save(input: Parameters<typeof updateOpportunity>[1]) {
    updateOpportunity(opportunity.id, input);
  }

  return (
    <div className="space-y-0">
      <PropertyRow
        icon={<StatusIcon />}
        label="Status"
        onClick={() => setEditing("status")}
        isEditing={editing === "status"}
      >
        {editing === "status" ? (
          <StatusEditor
            value={opportunity.status}
            onChange={(status) => {
              save({ status });
              setEditing(null);
            }}
            onClose={() => setEditing(null)}
          />
        ) : (
          <StatusPill status={opportunity.status} />
        )}
      </PropertyRow>

      <PropertyRow
        icon={<PersonIcon />}
        label="Assignee"
        onClick={() => setEditing("assignee")}
        isEditing={editing === "assignee"}
      >
        {editing === "assignee" ? (
          <AssigneeEditor
            selectedIds={opportunity.assignees.map((p) => p.id)}
            teamMembers={teamMembers}
            onChange={(assigneeIds) => save({ assigneeIds })}
            onClose={() => setEditing(null)}
          />
        ) : opportunity.assignees.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 px-1 py-0.5">
            {opportunity.assignees.map((person) => (
              <AssigneeChip key={person.id} person={person} />
            ))}
          </div>
        ) : (
          <span className="px-1 py-0.5 text-muted-foreground">Empty..</span>
        )}
      </PropertyRow>

      <PropertyRow
        icon={<CalendarIcon />}
        label="Due date"
        onClick={() => setEditing("dueDate")}
        isEditing={editing === "dueDate"}
      >
        {editing === "dueDate" ? (
          <DueDateEditor
            value={opportunity.dueDate}
            onSave={(dueDate) => {
              save({ dueDate });
              setEditing(null);
            }}
            onClose={() => setEditing(null)}
          />
        ) : (
          <span
            className={`px-1 py-0.5 ${
              opportunity.dueDate ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            {formatDueDate(opportunity.dueDate)}
          </span>
        )}
      </PropertyRow>

      <PropertyRow
        icon={<PaperclipIcon />}
        label="Description"
        onClick={() => setEditing("description")}
        isEditing={editing === "description"}
      >
        {editing === "description" ? (
          <DescriptionEditor
            value={opportunity.description}
            onSave={(description) => {
              save({ description });
              setEditing(null);
            }}
            onClose={() => setEditing(null)}
          />
        ) : (
          <span className="block px-1 py-0.5 text-foreground">
            {opportunity.description || (
              <span className="text-muted-foreground">Empty..</span>
            )}
          </span>
        )}
      </PropertyRow>
    </div>
  );
}

function StatusEditor({
  value,
  onChange,
  onClose,
}: {
  value: OpportunityStatus;
  onChange: (status: OpportunityStatus) => void;
  onClose: () => void;
}) {
  const selectRef = useAutoFocus<HTMLSelectElement>();

  return (
    <select
      ref={selectRef}
      value={value}
      onChange={(e) => onChange(e.target.value as OpportunityStatus)}
      onBlur={onClose}
      className="w-full max-w-xs rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground focus:border-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20"
    >
      {opportunityStatuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}

function AssigneeEditor({
  selectedIds,
  teamMembers,
  onChange,
  onClose,
}: {
  selectedIds: string[];
  teamMembers: { id: string; name: string; avatarUrl: string }[];
  onChange: (ids: string[]) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(selectedIds);

  function toggle(id: string) {
    const next = draft.includes(id)
      ? draft.filter((item) => item !== id)
      : [...draft, id];
    setDraft(next);
    onChange(next);
  }

  return (
    <div className="space-y-2 px-1 py-0.5" onBlur={onClose}>
      <div className="flex flex-wrap gap-1.5">
        {teamMembers.map((person) => {
          const selected = draft.includes(person.id);
          return (
            <button
              key={person.id}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => toggle(person.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs transition-colors duration-150 ${
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:bg-surface-muted"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.avatarUrl}
                alt=""
                className="h-4 w-4 rounded-full"
              />
              {person.name}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={onClose}
        className="text-xs text-muted hover:text-foreground"
      >
        Done
      </button>
    </div>
  );
}

function DueDateEditor({
  value,
  onSave,
  onClose,
}: {
  value: Date | null;
  onSave: (dueDate: string | null) => void;
  onClose: () => void;
}) {
  const inputRef = useAutoFocus<HTMLInputElement>();

  return (
    <div className="flex items-center gap-2 px-1 py-0.5">
      <PropertyInput
        ref={inputRef}
        type="date"
        defaultValue={toDateInputValue(value)}
        onBlur={(e) => {
          onSave(e.target.value || null);
          onClose();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSave((e.target as HTMLInputElement).value || null);
            onClose();
          }
          if (e.key === "Escape") onClose();
        }}
        className="max-w-[180px]"
      />
      {value && (
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            onSave(null);
            onClose();
          }}
          className="text-xs text-muted hover:text-foreground"
        >
          Clear
        </button>
      )}
    </div>
  );
}

function DescriptionEditor({
  value,
  onSave,
  onClose,
}: {
  value: string;
  onSave: (description: string) => void;
  onClose: () => void;
}) {
  const textareaRef = useAutoFocus<HTMLTextAreaElement>();
  const [draft, setDraft] = useState(value);

  function commit() {
    onSave(draft);
    onClose();
  }

  return (
    <PropertyTextarea
      ref={textareaRef}
      rows={3}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) commit();
      }}
      placeholder="Add a description..."
    />
  );
}
