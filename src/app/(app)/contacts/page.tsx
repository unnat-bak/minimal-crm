import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderContent } from "@/components/layout/PlaceholderContent";

export default function ContactsPage() {
  return (
    <main className="px-6 py-8">
      <PageHeader
        title="Contacts"
        description="People associated with your accounts and deals."
        count={0}
      />
      <PlaceholderContent
        title="No contacts yet"
        description="Contacts will appear here once you start linking people to opportunities and companies."
      />
    </main>
  );
}
