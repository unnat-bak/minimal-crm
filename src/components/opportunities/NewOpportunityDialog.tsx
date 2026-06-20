"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { useOpportunities } from "@/contexts/OpportunitiesContext";
import { opportunityStatuses } from "@/lib/create-opportunity";
import type { Opportunity, OpportunityStatus } from "@/lib/types";

interface NewOpportunityDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: (opportunity: Opportunity) => void;
}

interface FormState {
  title: string;
  status: OpportunityStatus;
  assigneeIds: string[];
  dueDate: string;
  description: string;
}

const defaultFormState: FormState = {
  title: "",
  status: "In Progress",
  assigneeIds: [],
  dueDate: "",
  description: "",
};

export function NewOpportunityDialog({
  open,
  onClose,
  onCreated,
}: NewOpportunityDialogProps) {
  const { createOpportunity, teamMembers } = useOpportunities();
  const [form, setForm] = useState<FormState>(defaultFormState);
  const [error, setError] = useState<string | null>(null);

  function resetForm() {
    setForm(defaultFormState);
    setError(null);
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  function toggleAssignee(id: string) {
    setForm((current) => ({
      ...current,
      assigneeIds: current.assigneeIds.includes(id)
        ? current.assigneeIds.filter((assigneeId) => assigneeId !== id)
        : [...current.assigneeIds, id],
    }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }

    const opportunity = createOpportunity({
      title: form.title,
      status: form.status,
      assigneeIds: form.assigneeIds,
      dueDate: form.dueDate || null,
      description: form.description,
    });

    resetForm();
    onCreated(opportunity);
  }

  return (
    <Dialog open={open} onClose={handleClose} title="New opportunity">
      <form onSubmit={handleSubmit} className="px-5 py-4">
        <div className="space-y-4">
          <Field label="Title" required>
            <input
              autoFocus
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Acme Corp Enterprise"
              className={inputClassName}
            />
          </Field>

          <Field label="Status">
            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as OpportunityStatus,
                })
              }
              className={inputClassName}
            >
              {opportunityStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Assignee">
            <div className="flex flex-wrap gap-2">
              {teamMembers.map((person) => {
                const selected = form.assigneeIds.includes(person.id);
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => toggleAssignee(person.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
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
          </Field>

          <Field label="Due date">
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              className={inputClassName}
            />
          </Field>

          <Field label="Description">
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Brief summary of the deal..."
              rows={3}
              className={`${inputClassName} resize-none`}
            />
          </Field>

          {error && (
            <p className="text-sm text-[var(--error-text)]">{error}</p>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create opportunity
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">
        {label}
        {required && <span className="text-muted-foreground"> *</span>}
      </span>
      {children}
    </label>
  );
}

const inputClassName =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20";
