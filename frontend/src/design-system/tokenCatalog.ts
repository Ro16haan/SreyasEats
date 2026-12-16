import type { ContrastUse } from "./contrast";

/**
 * The tokens shown on the /design page.
 * Only names live here; the actual values are read from the CSS at runtime,
 * so tokens.css stays the single source of truth.
 */

export type ColourToken = { name: string; label: string; use: string };
export type ColourGroup = { title: string; tokens: ColourToken[] };

export const colourGroups: ColourGroup[] = [
  {
    title: "Brand (from Sreyas)",
    tokens: [
      {
        name: "brand-navy",
        label: "Navy",
        use: "Primary: headers, primary text, vendor and admin chrome",
      },
      {
        name: "brand-royal",
        label: "Royal blue",
        use: "Interactive: links, selected tabs, focus rings",
      },
      { name: "brand-gold", label: "Gold", use: "The one main action per screen" },
      { name: "brand-gold-strong", label: "Gold strong", use: "Gold hover and pressed state" },
      { name: "brand-ink", label: "Brand ink", use: "Text on gold" },
    ],
  },
  {
    title: "Warm cream neutrals",
    tokens: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((step) => ({
      name: `cream-${step}`,
      label: `Cream ${step}`,
      use:
        step === 50
          ? "Page background"
          : step === 500
            ? "Input borders"
            : step === 600
              ? "Muted text"
              : "Neutral",
    })),
  },
  {
    title: "Text and surfaces",
    tokens: [
      { name: "ink", label: "Ink", use: "Body text" },
      { name: "ink-muted", label: "Ink muted", use: "Secondary text" },
      { name: "canvas", label: "Canvas", use: "Page background" },
      { name: "surface", label: "Surface", use: "Cards, sheets, inputs" },
      { name: "edge", label: "Edge", use: "Decorative card edges" },
      { name: "edge-strong", label: "Edge strong", use: "Input borders (3:1)" },
    ],
  },
  {
    title: "Status",
    tokens: [
      { name: "success", label: "Success", use: "Ready, paid, delivered" },
      { name: "success-soft", label: "Success soft", use: "Success badge background" },
      { name: "warning", label: "Warning", use: "Awaiting payment, pending" },
      { name: "warning-soft", label: "Warning soft", use: "Warning badge background" },
      { name: "danger", label: "Danger", use: "Rejected, failed, cancelled" },
      { name: "danger-soft", label: "Danger soft", use: "Danger badge background" },
      { name: "danger-strong", label: "Danger strong", use: "Danger button hover" },
      { name: "info", label: "Info", use: "Placed, preparing" },
      { name: "info-soft", label: "Info soft", use: "Info badge background" },
    ],
  },
  {
    title: "Labels and food markers",
    tokens: [
      { name: "demo", label: "DEMO", use: "DEMO badge background" },
      { name: "demo-stripe", label: "DEMO stripe", use: "Second stripe of the DEMO badge" },
      { name: "demo-ink", label: "DEMO ink", use: "DEMO badge text" },
      { name: "simulated", label: "SIMULATED", use: "SIMULATED banner" },
      { name: "simulated-soft", label: "SIMULATED soft", use: "SIMULATED badge background" },
      { name: "simulated-ink", label: "SIMULATED ink", use: "SIMULATED badge text" },
      { name: "veg", label: "Veg", use: "Vegetarian marker" },
      { name: "nonveg", label: "Non-veg", use: "Non-vegetarian marker" },
    ],
  },
];

export type ContrastPair = {
  foreground: string;
  background: string;
  use: ContrastUse;
  where: string;
  /** A pair we expect to fail: documented so nobody uses it. */
  forbidden?: boolean;
};

export const contrastPairs: ContrastPair[] = [
  { foreground: "ink", background: "canvas", use: "text", where: "Body text on the page" },
  { foreground: "ink", background: "surface", use: "text", where: "Body text on cards" },
  {
    foreground: "ink-muted",
    background: "canvas",
    use: "text",
    where: "Secondary text on the page",
  },
  { foreground: "ink-muted", background: "surface", use: "text", where: "Secondary text on cards" },
  { foreground: "brand-navy", background: "canvas", use: "text", where: "Headings" },
  { foreground: "white", background: "brand-navy", use: "text", where: "Text on navy bars" },
  { foreground: "white", background: "brand-royal", use: "text", where: "Text on royal buttons" },
  { foreground: "brand-royal", background: "canvas", use: "text", where: "Links on the page" },
  { foreground: "brand-royal", background: "surface", use: "text", where: "Links on cards" },
  {
    foreground: "brand-ink",
    background: "brand-gold",
    use: "text",
    where: "Main action button text",
  },
  { foreground: "brand-navy", background: "brand-gold", use: "text", where: "Navy text on gold" },
  { foreground: "success", background: "success-soft", use: "text", where: "Success badge" },
  { foreground: "warning", background: "warning-soft", use: "text", where: "Warning badge" },
  { foreground: "danger", background: "danger-soft", use: "text", where: "Danger badge" },
  { foreground: "info", background: "info-soft", use: "text", where: "Info badge" },
  { foreground: "demo-ink", background: "demo", use: "text", where: "DEMO badge" },
  { foreground: "demo-ink", background: "demo-stripe", use: "text", where: "DEMO badge stripe" },
  {
    foreground: "brand-ink",
    background: "brand-gold-strong",
    use: "text",
    where: "Main button, hover",
  },
  { foreground: "white", background: "danger", use: "text", where: "Danger button" },
  { foreground: "white", background: "danger-strong", use: "text", where: "Danger button, hover" },
  {
    foreground: "brand-royal",
    background: "info-soft",
    use: "text",
    where: "Secondary button, hover",
  },
  { foreground: "brand-royal", background: "cream-200", use: "text", where: "Ghost button, hover" },
  { foreground: "cream-800", background: "cream-200", use: "text", where: "Neutral badge" },
  { foreground: "danger", background: "surface", use: "text", where: "Field error text on cards" },
  {
    foreground: "danger",
    background: "canvas",
    use: "text",
    where: "Field error text on the page",
  },
  { foreground: "ink-muted", background: "cream-100", use: "text", where: "Disabled field text" },
  { foreground: "white", background: "simulated", use: "text", where: "SIMULATED banner" },
  {
    foreground: "simulated-ink",
    background: "simulated-soft",
    use: "text",
    where: "SIMULATED badge",
  },
  { foreground: "brand-navy", background: "surface", use: "text", where: "Price on a food card" },
  {
    foreground: "white",
    background: "success",
    use: "large-text-or-ui",
    where: "Timeline: done step",
  },
  {
    foreground: "white",
    background: "warning",
    use: "large-text-or-ui",
    where: "Timeline: attention step",
  },
  {
    foreground: "edge-strong",
    background: "surface",
    use: "large-text-or-ui",
    where: "Input border on a card",
  },
  {
    foreground: "edge-strong",
    background: "canvas",
    use: "large-text-or-ui",
    where: "Input border on the page",
  },
  { foreground: "brand-royal", background: "canvas", use: "large-text-or-ui", where: "Focus ring" },
  { foreground: "veg", background: "surface", use: "large-text-or-ui", where: "Veg marker" },
  { foreground: "nonveg", background: "surface", use: "large-text-or-ui", where: "Non-veg marker" },
  {
    foreground: "brand-gold",
    background: "surface",
    use: "text",
    where: "Gold text on white: never use",
    forbidden: true,
  },
];

/** Read a colour token's real value from the CSS that Tailwind generated. */
export function readColourToken(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
}
