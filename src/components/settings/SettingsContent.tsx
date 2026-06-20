"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { ThemeSettings } from "@/components/settings/ThemeSettings";
import { useTheme } from "@/contexts/ThemeProvider";
import { pagePadding } from "@/lib/layout";
import { themes } from "@/lib/theme";

export function SettingsContent() {
  const { theme } = useTheme();
  const activeTheme = themes.find((t) => t.id === theme);

  return (
    <main className={pagePadding}>
      <PageHeader
        title="Settings"
        description="Workspace preferences and configuration."
      />

      <div className="mx-auto max-w-2xl space-y-6">
        <ThemeSettings />

        <section className="rounded-lg border border-border bg-background px-5 py-4">
          <h2 className="text-sm font-semibold text-foreground">Current theme</h2>
          <p className="mt-1 text-sm text-muted">
            {activeTheme?.label ?? "Light"} — {activeTheme?.description}
          </p>
        </section>
      </div>
    </main>
  );
}
