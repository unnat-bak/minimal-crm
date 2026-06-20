import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderContent } from "@/components/layout/PlaceholderContent";

export default function CompaniesPage() {
  return (
    <main className="px-6 py-8">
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
