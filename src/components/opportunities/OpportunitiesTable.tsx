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
    <div className="overflow-hidden rounded-md border border-border">
      <table className="w-full table-fixed border-collapse text-[13px] leading-4">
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
          {opportunities.map((opp) => {
            const isSelected = selectedId === opp.id;
            return (
              <tr
                key={opp.id}
                onClick={() => onSelect(opp.id)}
                className={`${rowClass} cursor-pointer border-b border-border transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] last:border-b-0 hover:bg-surface-muted/50 ${
                  isSelected ? "bg-surface-muted/70" : ""
                }`}
              >
                <td className={cellClass}>
                  <div className="flex min-w-0 items-center gap-1.5 truncate">
                    <span className="truncate text-foreground">{opp.title}</span>
                    <span className="shrink-0 text-muted-foreground">
                      {opp.reference}
                    </span>
                  </div>
                </td>
                <td className={cellClass}>
                  <StatusPill status={opp.status} compact />
                </td>
                <td className={cellClass}>
                  <div className="flex min-w-0 items-center gap-1 overflow-hidden">
                    {opp.assignees.map((person) => (
                      <AssigneeChip key={person.id} person={person} compact />
                    ))}
                  </div>
                </td>
                <td className={cellClass}>
                  <span
                    className={`block truncate ${
                      opp.dueDate ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {formatDueDate(opp.dueDate)}
                  </span>
                </td>
                <td className={`${cellClass} truncate text-muted`}>
                  {opp.description}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
