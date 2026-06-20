export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "minimal-crm-theme";

export const themes: {
  id: Theme;
  label: string;
  description: string;
}[] = [
  {
    id: "light",
    label: "Light",
    description: "Clean black and white with neutral grays.",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Grayscale dark mode for low-light environments.",
  },
];

export function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}
