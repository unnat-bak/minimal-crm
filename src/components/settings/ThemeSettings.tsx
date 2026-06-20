"use client";

import { useTheme } from "@/contexts/ThemeProvider";
import { themes, type Theme } from "@/lib/theme";

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();

  return (
    <section className="rounded-lg border border-border bg-background">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold text-foreground">Appearance</h2>
        <p className="mt-0.5 text-sm text-muted">
          Choose how Minimal CRM looks on your device.
        </p>
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {themes.map((option) => (
          <ThemeOption
            key={option.id}
            option={option}
            selected={theme === option.id}
            onSelect={() => setTheme(option.id)}
          />
        ))}
      </div>
    </section>
  );
}

function ThemeOption({
  option,
  selected,
  onSelect,
}: {
  option: (typeof themes)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`rounded-lg border p-4 text-left transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        selected
          ? "border-foreground ring-1 ring-foreground"
          : "border-border hover:border-muted hover:bg-surface-muted/40"
      }`}
    >
      <ThemePreview theme={option.id} />
      <p className="mt-3 text-sm font-medium text-foreground">{option.label}</p>
      <p className="mt-0.5 text-xs text-muted">{option.description}</p>
    </button>
  );
}

function ThemePreview({ theme }: { theme: Theme }) {
  if (theme === "dark") {
    return (
      <div className="overflow-hidden rounded-md border border-[#262626] bg-[#0a0a0a] p-2">
        <div className="mb-2 flex gap-2">
          <div className="h-8 w-8 rounded bg-[#171717]" />
          <div className="flex-1 space-y-1">
            <div className="h-2 w-3/4 rounded bg-[#fafafa]" />
            <div className="h-2 w-1/2 rounded bg-[#737373]" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="h-2 rounded bg-[#262626]" />
          <div className="h-2 rounded bg-[#262626]" />
          <div className="h-2 w-2/3 rounded bg-[#262626]" />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-[#e5e5e5] bg-white p-2">
      <div className="mb-2 flex gap-2">
        <div className="h-8 w-8 rounded bg-[#f5f5f5]" />
        <div className="flex-1 space-y-1">
          <div className="h-2 w-3/4 rounded bg-[#0a0a0a]" />
          <div className="h-2 w-1/2 rounded bg-[#737373]" />
        </div>
      </div>
      <div className="space-y-1">
        <div className="h-2 rounded bg-[#f5f5f5]" />
        <div className="h-2 rounded bg-[#f5f5f5]" />
        <div className="h-2 w-2/3 rounded bg-[#f5f5f5]" />
      </div>
    </div>
  );
}
