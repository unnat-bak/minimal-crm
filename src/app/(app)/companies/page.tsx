import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderContent } from "@/components/layout/PlaceholderContent";
import { pagePadding } from "@/lib/layout";

export default function CompaniesPage() {
  return (
    <main className={pagePadding}>
      <PageHeader
        title="Companies"
        description="Organizations in your sales pipeline."
        count={0}
      />
      <PlaceholderContent
        title="No companies yet"
        description="Add companies to organize opportunities by account and track relationships."
      />
    </main>
  );
}
