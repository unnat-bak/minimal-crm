"use client";

import { Suspense, useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { NewOpportunityDialog } from "@/components/opportunities/NewOpportunityDialog";
import { OpportunitiesTable } from "@/components/opportunities/OpportunitiesTable";
import { OpportunityDetailPanel } from "@/components/opportunities/OpportunityDetailPanel";
import { useOpportunities } from "@/contexts/OpportunitiesContext";
import { useSelectedOpportunity } from "@/hooks/useSelectedOpportunity";
import { pagePadding } from "@/lib/layout";
import type { Opportunity } from "@/lib/types";

function OpportunitiesContent() {
  const { opportunities } = useOpportunities();
  const [dialogOpen, setDialogOpen] = useState(false);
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

  const displayOpportunity =
    isOpen && opportunity ? opportunity : panelOpportunity;

  function handleCreated(newOpportunity: Opportunity) {
    setDialogOpen(false);
    openOpportunity(newOpportunity.id);
  }

  return (
    <>
      <main className={pagePadding}>
        <PageHeader
          title="Opportunities"
          description="Track and manage your sales pipeline."
          count={total}
          actions={
            <>
              <Button variant="outline" className="hidden sm:inline-flex">
                <FilterIcon />
                Filter
              </Button>
              <Button variant="outline" className="hidden sm:inline-flex">
                <SortIcon />
                Sort
              </Button>
              <Button
                variant="primary"
                className="w-full sm:w-auto"
                onClick={() => setDialogOpen(true)}
              >
                <PlusIcon />
                New opportunity
              </Button>
            </>
          }
        />
        <OpportunitiesTable
          opportunities={opportunities}
          selectedId={selectedId}
          onSelect={openOpportunity}
        />
      </main>

      <NewOpportunityDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onCreated={handleCreated}
      />

      {displayOpportunity && (
        <OpportunityDetailPanel
          opportunity={displayOpportunity}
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

function FilterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2 3.5h10M4.5 7h5M6.5 10.5h1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M4 3v8M4 11l-2-2M4 11l2-2M10 11V3M10 3l-2 2M10 3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M7 3v8M3 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
