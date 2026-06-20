"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { OpportunityTab } from "@/lib/types";
import { TAB_DURATION_MS } from "@/lib/motion";

const tabs: { id: OpportunityTab; label: string }[] = [
  { id: "activity", label: "Activity Overview" },
  { id: "tasks", label: "Tasks" },
  { id: "descriptions", label: "Descriptions" },
];

interface OpportunityTabsProps {
  activeTab: OpportunityTab;
  onTabChange: (tab: OpportunityTab) => void;
  children: React.ReactNode;
}

export function OpportunityTabs({
  activeTab,
  onTabChange,
  children,
}: OpportunityTabsProps) {
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<OpportunityTab, HTMLButtonElement>>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    function updateIndicator() {
      const activeEl = tabRefs.current[activeTab];
      const listEl = tabListRef.current;
      if (!activeEl || !listEl) return;

      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      });
    }

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeTab]);

  return (
    <div>
      <div
        ref={tabListRef}
        className="relative flex gap-4 overflow-x-auto border-b border-border px-4 sm:gap-6 sm:px-6"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => {
              if (el) tabRefs.current[tab.id] = el;
            }}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`relative shrink-0 whitespace-nowrap pb-3 text-sm transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              activeTab === tab.id
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
        <span
          aria-hidden
          className="absolute bottom-0 h-0.5 bg-foreground motion-reduce:transition-none"
          style={{
            left: indicator.left,
            width: indicator.width,
            transition: `left ${TAB_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1), width ${TAB_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
          }}
        />
      </div>
      <div key={activeTab} className="animate-tab-content-enter px-4 py-5 motion-reduce:animate-none sm:px-6">
        {children}
      </div>
    </div>
  );
}

export function TasksPlaceholder() {
  return (
    <p className="text-sm text-muted-foreground">No tasks yet.</p>
  );
}

export function DescriptionsPlaceholder() {
  return (
    <p className="text-sm text-muted-foreground">
      No additional descriptions yet.
    </p>
  );
}
