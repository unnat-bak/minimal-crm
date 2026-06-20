"use client";

import { useEffect, useState } from "react";
import { useOpportunities } from "@/contexts/OpportunitiesContext";
import type { Opportunity } from "@/lib/types";
import { PropertyTextarea } from "./PropertyRow";

interface OpportunityDescriptionTabProps {
  opportunity: Opportunity;
}

export function OpportunityDescriptionTab({
  opportunity,
}: OpportunityDescriptionTabProps) {
  const { updateOpportunity } = useOpportunities();
  const [draft, setDraft] = useState(opportunity.description);

  useEffect(() => {
    setDraft(opportunity.description);
  }, [opportunity.id, opportunity.description]);

  function save() {
    if (draft.trim() !== opportunity.description) {
      updateOpportunity(opportunity.id, { description: draft });
    }
  }

  return (
    <div className="space-y-2">
      <PropertyTextarea
        rows={8}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
        }}
        placeholder="Write a detailed description for this opportunity..."
      />
      <p className="text-xs text-muted-foreground">
        Changes save automatically when you click away. Use Cmd+Enter to save.
      </p>
    </div>
  );
}
