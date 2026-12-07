import type { Theme } from "./theme";

const toKebab = (s: string) => s.replace(/([A-Z])/g, "-$1").toLowerCase();

/** Converts the theme object into CSS custom properties on :root. */
export function themeToCssVariables(theme: Theme): string {
  const lines: string[] = [];

  for (const [key, value] of Object.entries(theme.colors)) {
    lines.push(`--theme-color-${toKebab(key)}: ${value};`);
  }
  for (const [key, value] of Object.entries(theme.radius)) {
    lines.push(`--theme-radius-${toKebab(key)}: ${value};`);
  }
  for (const [key, value] of Object.entries(theme.shadows)) {
    lines.push(`--theme-shadow-${toKebab(key)}: ${value};`);
  }
  lines.push(`--theme-heading-tracking: ${theme.typography.headingTracking};`);
  lines.push(`--theme-max-width: ${theme.layout.maxWidth};`);

  return `:root{${lines.join("")}}`;
}
