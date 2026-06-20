"use client";

import { useEffect, useRef, useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import type { Opportunity, OpportunityTab } from "@/lib/types";
import { ActivityTimeline } from "./ActivityTimeline";
import { OpportunityDescriptionTab } from "./OpportunityDescriptionTab";
import { OpportunityHeader } from "./OpportunityHeader";
import { OpportunityProperties } from "./OpportunityProperties";
import {
  OpportunityTabs,
  TasksPlaceholder,
} from "./OpportunityTabs";
import { OpportunityTopBar } from "./OpportunityTopBar";

type RecordDirection = "down" | "up" | "none";

interface OpportunityDetailPanelProps {
  opportunity: Opportunity;
  index: number;
  total: number;
  isOpen: boolean;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onClose: () => void;
  onExited?: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function OpportunityDetailPanel({
  opportunity,
  index,
  total,
  isOpen,
  canGoPrevious,
  canGoNext,
  onClose,
  onExited,
  onPrevious,
  onNext,
}: OpportunityDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<OpportunityTab>("activity");
  const [recordDirection, setRecordDirection] = useState<RecordDirection>("none");
  const prevIndexRef = useRef(index);
  const prevOpportunityIdRef = useRef(opportunity.id);

  useEffect(() => {
    if (opportunity.id !== prevOpportunityIdRef.current) {
      setActiveTab("activity");
      prevOpportunityIdRef.current = opportunity.id;
    }
  }, [opportunity.id]);

  useEffect(() => {
    if (index === prevIndexRef.current) return;

    setRecordDirection(index > prevIndexRef.current ? "down" : "up");
    prevIndexRef.current = index;
  }, [index]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "j" && canGoNext) onNext();
      if (e.key === "k" && canGoPrevious) onPrevious();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, canGoNext, canGoPrevious, onNext, onPrevious]);

  const recordAnimationClass =
    recordDirection === "down"
      ? "animate-record-enter-down"
      : recordDirection === "up"
        ? "animate-record-enter-up"
        : "";

  return (
    <Sheet open={isOpen} onClose={onClose} onExited={onExited}>
      <div
        key={opportunity.id}
        className={`flex h-full flex-col overflow-y-auto motion-reduce:animate-none ${recordAnimationClass}`}
      >
        <OpportunityTopBar
          index={index}
          total={total}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
          onPrevious={onPrevious}
          onNext={onNext}
        />
        <OpportunityHeader opportunity={opportunity} />
        <OpportunityTabs activeTab={activeTab} onTabChange={setActiveTab}>
          {activeTab === "activity" && (
            <div className="space-y-6">
              <OpportunityProperties opportunity={opportunity} />
              <div className="border-t border-border pt-5">
                <ActivityTimeline activities={opportunity.activities} />
              </div>
            </div>
          )}
          {activeTab === "tasks" && <TasksPlaceholder />}
          {activeTab === "descriptions" && (
            <OpportunityDescriptionTab opportunity={opportunity} />
          )}
        </OpportunityTabs>
      </div>
    </Sheet>
  );
}
