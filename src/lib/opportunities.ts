import { opportunities } from "./mock-data";
import type { Opportunity } from "./types";

export function getAllOpportunities(): Opportunity[] {
  return opportunities;
}

export function getOpportunityById(id: string): Opportunity | undefined {
  return opportunities.find((opp) => opp.id === id);
}

export function getOpportunityIndex(id: string): number {
  return opportunities.findIndex((opp) => opp.id === id);
}

export function getOpportunityAtIndex(index: number): Opportunity | undefined {
  if (index < 0 || index >= opportunities.length) return undefined;
  return opportunities[index];
}

export function getOpportunityCount(): number {
  return opportunities.length;
}
