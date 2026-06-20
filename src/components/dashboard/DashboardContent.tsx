"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusPill } from "@/components/opportunities/chips/StatusPill";
import { useOpportunities } from "@/contexts/OpportunitiesContext";
import { pagePadding } from "@/lib/layout";
import type { OpportunityStatus } from "@/lib/types";

export function DashboardContent() {
  const { opportunities } = useOpportunities();
  const stats = getPipelineStats(opportunities);

  return (
    <main className={pagePadding}>
      <PageHeader
        title="Dashboard"
        description="Overview of your sales pipeline and recent activity."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total opportunities" value={stats.total} />
        <StatCard label="In progress" value={stats.inProgress} accent="blue" />
        <StatCard label="Won" value={stats.won} accent="green" />
        <StatCard label="Needs attention" value={stats.delayed} accent="orange" />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Recent opportunities
          </h2>
          <Link
            href="/opportunities"
            className="text-sm text-foreground/80 hover:text-foreground hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="overflow-hidden rounded-md border border-border">
          <div className="overflow-x-auto md:overflow-visible">
            <table className="w-full min-w-[480px] table-fixed border-collapse text-[13px] leading-4 md:min-w-0">
            <thead>
              <tr className="h-[34px] border-b border-border text-left">
                <th className="px-2 py-0 font-normal text-muted-foreground">Name</th>
                <th className="px-2 py-0 font-normal text-muted-foreground">Status</th>
                <th className="px-2 py-0 font-normal text-muted-foreground">Assignee</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.slice(0, 5).map((opp) => (
                <tr
                  key={opp.id}
                  className="h-[34px] border-b border-border last:border-b-0 hover:bg-surface-muted/50"
                >
                  <td className="px-2 py-0 align-middle">
                    <Link
                      href={`/opportunities?id=${opp.id}`}
                      className="block truncate text-foreground hover:underline"
                    >
                      {opp.title}
                      <span className="ml-1.5 text-muted-foreground">
                        {opp.reference}
                      </span>
                    </Link>
                  </td>
                  <td className="px-2 py-0 align-middle">
                    <StatusPill status={opp.status} compact />
                  </td>
                  <td className="truncate px-2 py-0 align-middle text-muted">
                    {opp.assignees.length > 0
                      ? opp.assignees.map((a) => a.name).join(", ")
                      : "Empty.."}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "blue" | "green" | "orange";
}) {
  const accentClass =
    accent === "blue"
      ? "text-[var(--status-in-progress-text)]"
      : accent === "green"
        ? "text-[var(--status-won-text)]"
        : accent === "orange"
          ? "text-[var(--status-delayed-text)]"
          : "text-foreground";

  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-semibold ${accentClass}`}>{value}</p>
    </div>
  );
}

function getPipelineStats(opportunities: { status: OpportunityStatus }[]) {
  return {
    total: opportunities.length,
    inProgress: opportunities.filter(
      (o) => o.status === "In Progress" || o.status === "Negotiation",
    ).length,
    won: opportunities.filter((o) => o.status === "Won").length,
    delayed: opportunities.filter((o) => o.status === "Delayed").length,
  };
}
