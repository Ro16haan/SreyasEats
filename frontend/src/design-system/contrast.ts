/**
 * WCAG 2.x contrast checking.
 * Formula from the WCAG definition of relative luminance and contrast ratio.
 * AA thresholds: 4.5:1 for normal text, 3:1 for large text (24px, or 18.66px bold)
 * and for essential UI parts such as input borders and focus rings.
 */

export type ContrastUse = "text" | "large-text-or-ui";

export const AA_THRESHOLD: Record<ContrastUse, number> = {
  text: 4.5,
  "large-text-or-ui": 3,
};

function channelToLinear(value255: number): number {
  const c = value255 / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function parseHex(hex: string): [number, number, number] {
  let clean = hex.trim().replace("#", "");
  // The production build shortens colours like #ffffff to #fff, so accept both forms.
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    clean = clean
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Expected a hex colour like #0e2a66 or #fff, got "${hex}"`);
  }
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16)) as [number, number, number];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex).map(channelToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const [lighter, darker] = a > b ? [a, b] : [b, a];
  return (lighter + 0.05) / (darker + 0.05);
}

export function passesAA(ratio: number, use: ContrastUse): boolean {
  return ratio >= AA_THRESHOLD[use];
}
