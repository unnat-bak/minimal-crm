import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderContent } from "@/components/layout/PlaceholderContent";
import { pagePadding } from "@/lib/layout";

export default function ActivitiesPage() {
  return (
    <main className={pagePadding}>
      <PageHeader
        title="Activities"
        description="Meetings, calls, and tasks across all records."
      />
      <PlaceholderContent
        title="Activity feed coming soon"
        description="A unified timeline of meetings, tasks, and notes will appear here."
      />
    </main>
  );
}
