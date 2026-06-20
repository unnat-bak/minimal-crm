import { PageHeader } from "@/components/layout/PageHeader";
import { PlaceholderContent } from "@/components/layout/PlaceholderContent";

export default function SettingsPage() {
  return (
    <main className="px-6 py-8">
      <PageHeader
        title="Settings"
        description="Workspace preferences and configuration."
      />
      <PlaceholderContent
        title="Settings"
        description="Workspace settings, pipeline stages, and integrations will be configurable here."
      />
    </main>
  );
}
