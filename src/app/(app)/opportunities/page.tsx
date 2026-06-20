"use client";

import { Suspense, useEffect, useState } from "react";
import {
  OpportunitiesPageActions,
  PageHeader,
} from "@/components/layout/PageHeader";
import { OpportunitiesTable } from "@/components/opportunities/OpportunitiesTable";
import { OpportunityDetailPanel } from "@/components/opportunities/OpportunityDetailPanel";
import { useSelectedOpportunity } from "@/hooks/useSelectedOpportunity";
import { getAllOpportunities } from "@/lib/opportunities";
import type { Opportunity } from "@/lib/types";

function OpportunitiesContent() {
  const opportunities = getAllOpportunities();
  const {
    opportunity,
    selectedId,
    index,
    total,
    isOpen,
    openOpportunity,
    closeOpportunity,
    goToPrevious,
    goToNext,
    canGoPrevious,
    canGoNext,
  } = useSelectedOpportunity();

  const [panelOpportunity, setPanelOpportunity] = useState<Opportunity | null>(
    null,
  );

  useEffect(() => {
    if (opportunity) {
      setPanelOpportunity(opportunity);
    }
  }, [opportunity]);

  return (
    <>
      <main className="px-6 py-8">
        <PageHeader
          title="Opportunities"
          description="Track and manage your sales pipeline."
          count={total}
          actions={<OpportunitiesPageActions />}
        />
        <OpportunitiesTable
          opportunities={opportunities}
          selectedId={selectedId}
          onSelect={openOpportunity}
        />
      </main>

      {panelOpportunity && (
        <OpportunityDetailPanel
          opportunity={panelOpportunity}
          index={index}
          total={total}
          isOpen={isOpen}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
          onClose={closeOpportunity}
          onExited={() => setPanelOpportunity(null)}
          onPrevious={goToPrevious}
          onNext={goToNext}
        />
      )}
    </>
  );
}

export default function OpportunitiesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted">Loading...</div>}>
      <OpportunitiesContent />
    </Suspense>
  );
}
