import type { Opportunity } from "@/lib/types";
import { formatDueDate } from "@/lib/format";
import { AssigneeChip } from "./chips/AssigneeChip";
import { StatusPill } from "./chips/StatusPill";

interface OpportunitiesTableProps {
  opportunities: Opportunity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const cellClass = "px-2 py-0 align-middle";
const rowClass = "h-[34px]";

export function OpportunitiesTable({
  opportunities,
  selectedId,
  onSelect,
}: OpportunitiesTableProps) {
  return (
    <>
      <div className="md:hidden">
        <OpportunitiesMobileList
          opportunities={opportunities}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      </div>

      <div className="hidden overflow-hidden rounded-md border border-border md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-collapse text-[13px] leading-4">
            <thead>
              <tr className={`${rowClass} border-b border-border text-left`}>
                <th className={`${cellClass} w-[22%] font-normal text-muted-foreground`}>
                  Name
                </th>
                <th className={`${cellClass} w-[14%] font-normal text-muted-foreground`}>
                  Status
                </th>
                <th className={`${cellClass} w-[20%] font-normal text-muted-foreground`}>
                  Assignee
                </th>
                <th className={`${cellClass} w-[12%] font-normal text-muted-foreground`}>
                  Due date
                </th>
                <th className={`${cellClass} font-normal text-muted-foreground`}>
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map((opp) => (
                <DesktopRow
                  key={opp.id}
                  opportunity={opp}
                  isSelected={selectedId === opp.id}
                  onSelect={() => onSelect(opp.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function DesktopRow({
  opportunity,
  isSelected,
  onSelect,
}: {
  opportunity: Opportunity;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <tr
      onClick={onSelect}
      className={`${rowClass} cursor-pointer border-b border-border transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] last:border-b-0 hover:bg-surface-muted/50 ${
        isSelected ? "bg-surface-muted/70" : ""
      }`}
    >
      <td className={cellClass}>
        <div className="flex min-w-0 items-center gap-1.5 truncate">
          <span className="truncate text-foreground">{opportunity.title}</span>
          <span className="shrink-0 text-muted-foreground">
            {opportunity.reference}
          </span>
        </div>
      </td>
      <td className={cellClass}>
        <StatusPill status={opportunity.status} compact />
      </td>
      <td className={cellClass}>
        <div className="flex min-w-0 items-center gap-1 overflow-hidden">
          {opportunity.assignees.map((person) => (
            <AssigneeChip key={person.id} person={person} compact />
          ))}
        </div>
      </td>
      <td className={cellClass}>
        <span
          className={`block truncate ${
            opportunity.dueDate ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          {formatDueDate(opportunity.dueDate)}
        </span>
      </td>
      <td className={`${cellClass} truncate text-muted`}>
        {opportunity.description}
      </td>
    </tr>
  );
}

function OpportunitiesMobileList({
  opportunities,
  selectedId,
  onSelect,
}: {
  opportunities: Opportunity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="divide-y divide-border rounded-md border border-border">
      {opportunities.map((opp) => {
        const isSelected = selectedId === opp.id;
        return (
          <li key={opp.id}>
            <button
              type="button"
              onClick={() => onSelect(opp.id)}
              className={`w-full px-4 py-3.5 text-left transition-colors active:bg-surface-muted ${
                isSelected ? "bg-surface-muted/70" : "hover:bg-surface-muted/50"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">
                    {opp.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {opp.reference}
                  </p>
                </div>
                <StatusPill status={opp.status} compact />
              </div>
              {opp.description && (
                <p className="mt-2 line-clamp-2 text-sm text-muted">
                  {opp.description}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span>
                  {opp.assignees.length > 0
                    ? opp.assignees.map((a) => a.name).join(", ")
                    : "Unassigned"}
                </span>
                <span aria-hidden>·</span>
                <span>{formatDueDate(opp.dueDate)}</span>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
