"use client";

import { useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useOpportunities } from "@/contexts/OpportunitiesContext";

const OPPORTUNITIES_PATH = "/opportunities";

export function useSelectedOpportunity() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("id");
  const {
    opportunities,
    getOpportunityById,
    getOpportunityIndex,
    getOpportunityAtIndex,
  } = useOpportunities();

  const opportunity = useMemo(
    () => (selectedId ? getOpportunityById(selectedId) : undefined),
    [selectedId, getOpportunityById, opportunities],
  );

  const index = selectedId ? getOpportunityIndex(selectedId) : -1;
  const total = opportunities.length;
  const isOpen = Boolean(opportunity);

  const setSelectedId = useCallback(
    (id: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (id) {
        params.set("id", id);
      } else {
        params.delete("id");
      }
      const query = params.toString();
      router.push(
        query ? `${OPPORTUNITIES_PATH}?${query}` : OPPORTUNITIES_PATH,
        { scroll: false },
      );
    },
    [router, searchParams],
  );

  const openOpportunity = useCallback(
    (id: string) => setSelectedId(id),
    [setSelectedId],
  );

  const closeOpportunity = useCallback(
    () => setSelectedId(null),
    [setSelectedId],
  );

  const goToPrevious = useCallback(() => {
    if (index <= 0) return;
    const prev = getOpportunityAtIndex(index - 1);
    if (prev) setSelectedId(prev.id);
  }, [index, setSelectedId, getOpportunityAtIndex]);

  const goToNext = useCallback(() => {
    if (index < 0 || index >= total - 1) return;
    const next = getOpportunityAtIndex(index + 1);
    if (next) setSelectedId(next.id);
  }, [index, total, setSelectedId, getOpportunityAtIndex]);

  return {
    opportunity,
    selectedId,
    index,
    total,
    isOpen,
    openOpportunity,
    closeOpportunity,
    goToPrevious,
    goToNext,
    canGoPrevious: index > 0,
    canGoNext: index >= 0 && index < total - 1,
  };
}
