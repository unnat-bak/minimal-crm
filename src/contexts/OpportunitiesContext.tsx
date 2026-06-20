"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { buildOpportunity, type CreateOpportunityInput } from "@/lib/create-opportunity";
import { initialOpportunities, teamMembers } from "@/lib/mock-data";
import {
  applyOpportunityUpdate,
  type UpdateOpportunityInput,
} from "@/lib/update-opportunity";
import type { Opportunity, Person } from "@/lib/types";

interface OpportunitiesContextValue {
  opportunities: Opportunity[];
  teamMembers: Person[];
  createOpportunity: (input: CreateOpportunityInput) => Opportunity;
  updateOpportunity: (id: string, input: UpdateOpportunityInput) => Opportunity | undefined;
  getOpportunityById: (id: string) => Opportunity | undefined;
  getOpportunityIndex: (id: string) => number;
  getOpportunityAtIndex: (index: number) => Opportunity | undefined;
}

const OpportunitiesContext = createContext<OpportunitiesContextValue | null>(null);

export function OpportunitiesProvider({ children }: { children: ReactNode }) {
  const [opportunities, setOpportunities] =
    useState<Opportunity[]>(initialOpportunities);

  const getOpportunityById = useCallback(
    (id: string) => opportunities.find((opp) => opp.id === id),
    [opportunities],
  );

  const getOpportunityIndex = useCallback(
    (id: string) => opportunities.findIndex((opp) => opp.id === id),
    [opportunities],
  );

  const getOpportunityAtIndex = useCallback(
    (index: number) => {
      if (index < 0 || index >= opportunities.length) return undefined;
      return opportunities[index];
    },
    [opportunities],
  );

  const createOpportunity = useCallback(
    (input: CreateOpportunityInput) => {
      const opportunity = buildOpportunity(input, teamMembers, opportunities);
      setOpportunities((current) => [opportunity, ...current]);
      return opportunity;
    },
    [opportunities],
  );

  const updateOpportunity = useCallback(
    (id: string, input: UpdateOpportunityInput) => {
      let updated: Opportunity | undefined;

      setOpportunities((current) =>
        current.map((opp) => {
          if (opp.id !== id) return opp;
          updated = applyOpportunityUpdate(opp, input, teamMembers);
          return updated;
        }),
      );

      return updated;
    },
    [],
  );

  const value = useMemo(
    () => ({
      opportunities,
      teamMembers,
      createOpportunity,
      updateOpportunity,
      getOpportunityById,
      getOpportunityIndex,
      getOpportunityAtIndex,
    }),
    [
      opportunities,
      createOpportunity,
      updateOpportunity,
      getOpportunityById,
      getOpportunityIndex,
      getOpportunityAtIndex,
    ],
  );

  return (
    <OpportunitiesContext.Provider value={value}>
      {children}
    </OpportunitiesContext.Provider>
  );
}

export function useOpportunities() {
  const context = useContext(OpportunitiesContext);
  if (!context) {
    throw new Error("useOpportunities must be used within OpportunitiesProvider");
  }
  return context;
}
