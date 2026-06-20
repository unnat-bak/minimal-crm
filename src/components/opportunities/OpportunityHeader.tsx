"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useOpportunities } from "@/contexts/OpportunitiesContext";
import { formatCreatedAt } from "@/lib/format";
import type { Opportunity } from "@/lib/types";
import { DocumentIcon, PropertyInput, useAutoFocus } from "./PropertyRow";

interface OpportunityHeaderProps {
  opportunity: Opportunity;
}

export function OpportunityHeader({ opportunity }: OpportunityHeaderProps) {
  const { updateOpportunity } = useOpportunities();
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingSource, setEditingSource] = useState(false);
  const [titleDraft, setTitleDraft] = useState(opportunity.title);

  useEffect(() => {
    setTitleDraft(opportunity.title);
    setEditingTitle(false);
    setEditingSource(false);
  }, [opportunity.id, opportunity.title]);

  function saveTitle() {
    const trimmed = titleDraft.trim();
    if (trimmed && trimmed !== opportunity.title) {
      updateOpportunity(opportunity.id, { title: trimmed });
    } else {
      setTitleDraft(opportunity.title);
    }
    setEditingTitle(false);
  }

  const metaParts = [
    `Created at ${formatCreatedAt(opportunity.createdAt)}`,
    editingSource ? null : opportunity.sourceDocument,
  ].filter(Boolean);

  return (
    <div className="px-4 pb-4 pt-4 sm:px-6 sm:pt-5">
      <div className="mb-2 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        {metaParts.length > 0 && (
          <span>{metaParts.join(" | ")}</span>
        )}
        {metaParts.length > 0 && !editingSource && (
          <span className="text-muted-foreground/60">|</span>
        )}
        {editingSource ? (
          <SourceDocumentEditor
            value={opportunity.sourceDocument ?? ""}
            onSave={(sourceDocument) => {
              updateOpportunity(opportunity.id, { sourceDocument });
              setEditingSource(false);
            }}
            onClose={() => setEditingSource(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditingSource(true)}
            className="inline-flex items-center gap-1 rounded px-1 transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            <DocumentIcon />
            {opportunity.sourceDocument ?? "Add source document"}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          {editingTitle ? (
            <TitleEditor
              value={titleDraft}
              reference={opportunity.reference}
              onChange={setTitleDraft}
              onSave={saveTitle}
              onCancel={() => {
                setTitleDraft(opportunity.title);
                setEditingTitle(false);
              }}
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              className="w-full rounded-md px-1 py-0.5 text-left transition-colors hover:bg-surface-muted/60"
            >
              <h1 className="text-xl font-semibold leading-tight text-foreground sm:text-2xl">
                {opportunity.title} - {opportunity.reference}
              </h1>
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2 self-start">
          <Button variant="outline" type="button">
            <GearIcon />
            <span className="hidden sm:inline">Properties</span>
          </Button>
          <Button variant="primary" type="button">
            <ShareIcon />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

function TitleEditor({
  value,
  reference,
  onChange,
  onSave,
  onCancel,
}: {
  value: string;
  reference: string;
  onChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const inputRef = useAutoFocus<HTMLInputElement>();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
      <PropertyInput
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onSave}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSave();
          if (e.key === "Escape") onCancel();
        }}
        className="text-xl font-semibold sm:text-2xl"
      />
      <span className="shrink-0 text-lg font-semibold text-muted-foreground sm:text-2xl">
        - {reference}
      </span>
    </div>
  );
}

function SourceDocumentEditor({
  value,
  onSave,
  onClose,
}: {
  value: string;
  onSave: (value: string) => void;
  onClose: () => void;
}) {
  const inputRef = useAutoFocus<HTMLInputElement>();
  const [draft, setDraft] = useState(value);

  function commit() {
    onSave(draft);
    onClose();
  }

  return (
    <PropertyInput
      ref={inputRef}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") onClose();
      }}
      placeholder="Wellness.pdf"
      className="h-6 max-w-[200px] text-xs"
    />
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
