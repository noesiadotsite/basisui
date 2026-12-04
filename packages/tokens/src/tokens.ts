/**
 * Basis UI's tokens: the one source of every value.
 * `tokens.css`, `tokens.json` and these constants are generated from here.
 */

export type ThemeName = "light" | "dark";

export interface ColorToken {
  readonly light: string;
  readonly dark: string;
  readonly use: string;
}

/** Colour roles, light and dark. */
export const color = {
  paper: { light: "#f6f5f0", dark: "#111317", use: "the ground" },
  panel: { light: "#fbfaf7", dark: "#16181d", use: "sidebar, fields, cards" },
  sheet: { light: "#fffefa", dark: "#16181d", use: "the page written on" },
  ink: { light: "#15171c", dark: "#ecebe6", use: "text" },
  quiet: { light: "#474c57", dark: "#b9bcc4", use: "secondary text" },
  faint: { light: "#62676f", dark: "#8d929b", use: "small and tertiary text" },
  line: { light: "#d8d6ce", dark: "#2c2f36", use: "button and card edges" },
  hairline: { light: "#e7e5de", dark: "#23262c", use: "rules between rows" },
  "line-strong": {
    light: "#868b96",
    dark: "#80858f",
    use: "control boundaries, the open ring",
  },
  accent: { light: "#2340c8", dark: "#8aa0ff", use: "actions, labels, right marks, focus" },
  "accent-ink": {
    light: "#1a32a3",
    dark: "#a9baff",
    use: "links; accent text on accent ground",
  },
  "accent-ground": { light: "#e9edfb", dark: "#1b2140", use: "pressed and current" },
  "accent-line": { light: "#b9c5f2", dark: "#34407a", use: "edge of a pressed button" },
  "on-accent": { light: "#ffffff", dark: "#0d1020", use: "text on accent" },
  fault: { light: "#b3261e", dark: "#ff8a7e", use: "a mistake, a deletion" },
  "fault-ink": { light: "#9a1f18", dark: "#ffa69c", use: "fault text on fault ground" },
  "fault-ground": { light: "#fbeae8", dark: "#3a1d1b", use: "ground of a fault" },
  "fault-line": { light: "#efc3be", dark: "#6b2d28", use: "edge of the fault button" },
  "on-fault": { light: "#ffffff", dark: "#111317", use: "text on fault" },
  ochre: { light: "#8a5a00", dark: "#e0b15a", use: "asked, not yet done" },
  "ochre-ground": { light: "#f7efdc", dark: "#2e2615", use: "its ground" },
  "ochre-line": { light: "#e8d9b4", dark: "#4a3d22", use: "edge on ochre ground" },
  grid: {
    light: "rgba(30, 40, 80, 0.055)",
    dark: "rgba(220, 225, 255, 0.045)",
    use: "the squared lines",
  },
  hover: { light: "rgba(21, 23, 28, 0.05)", dark: "rgba(236, 235, 230, 0.07)", use: "hover wash" },
  veil: { light: "rgba(17, 19, 23, 0.38)", dark: "rgba(0, 0, 0, 0.56)", use: "behind a raised sheet" },
  selection: {
    light: "rgba(35, 64, 200, 0.16)",
    dark: "rgba(138, 160, 255, 0.22)",
    use: "selected text",
  },
  "sheet-rule": { light: "#c9d4f2", dark: "#2b3460", use: "ruled lines (math)" },
  "sheet-margin": { light: "#e7c3bf", dark: "#4a2e2b", use: "margin rule (math)" },
  pen: { light: "#26305e", dark: "#b9c5ff", use: "handwriting ink (math)" },
} as const satisfies Record<string, ColorToken>;

export type ColorRole = keyof typeof color;

/** The three faces and their stacks. */
export const font = {
  sans: {
    value: 'Inter, "Inter Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    use: "the interface speaking",
  },
  serif: {
    value: '"Source Serif 4", "Source Serif Pro", Georgia, serif',
    use: "the author, the mathematics, titles of works",
  },
  mono: { value: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace', use: "labels, numbers, where you are" },
} as const;

export type FontFamily = keyof typeof font;

export interface TypeToken {
  readonly family: FontFamily;
  readonly weight: number;
  readonly size: number;
  readonly lineHeight: number;
  readonly tracking?: string;
  readonly caps?: boolean;
  readonly tabular?: boolean;
  readonly use: string;
}

/** Type roles. */
export const type = {
  title: { family: "sans", weight: 700, size: 32, lineHeight: 1.12, tracking: "-0.02em", use: "a place's title" },
  section: { family: "sans", weight: 700, size: 22, lineHeight: 1.2, tracking: "-0.01em", use: "a section's title" },
  body: { family: "sans", weight: 400, size: 15, lineHeight: 1.5, use: "the interface speaking" },
  "body-strong": { family: "sans", weight: 500, size: 15, lineHeight: 1.5, use: "button words, emphasis" },
  small: { family: "sans", weight: 400, size: 13.5, lineHeight: 1.45, use: "notes, help under a field" },
  control: { family: "sans", weight: 500, size: 14, lineHeight: 1, use: "words in bars and chips" },
  choice: { family: "mono", weight: 400, size: 14, lineHeight: 1, use: "words in a segmented choice" },
  prose: { family: "serif", weight: 400, size: 19, lineHeight: 1.5, use: "an author's text, at a 680 px measure" },
  "work-title": {
    family: "serif",
    weight: 600,
    size: 24,
    lineHeight: 1.25,
    use: "the title of a book, lesson or idea",
  },
  label: { family: "mono", weight: 500, size: 11.5, lineHeight: 1.4, tracking: "0.09em", caps: true, use: "[ LABEL ]" },
  where: {
    family: "mono",
    weight: 500,
    size: 12,
    lineHeight: 1.4,
    tracking: "0.04em",
    caps: true,
    use: "where you are",
  },
  number: { family: "mono", weight: 500, size: 12, lineHeight: 1, tabular: true, use: "line numbers" },
} as const satisfies Record<string, TypeToken>;

export type TypeRole = keyof typeof type;

/** Spacing steps in px. */
export const space = [4, 8, 12, 16, 24, 32, 40, 56] as const;

/** Control heights in px. */
export const size = {
  control: 40,
  "control-bar": 36,
  "control-touch": 44,
  chip: 30,
  sign: 36,
} as const;

/** Corners, lines, focus and the ground. */
export const shape = {
  radius: "2px",
  stroke: "1px",
  "focus-width": "2px",
  "focus-offset": "2px",
  "disabled-opacity": "0.45",
  "grid-size": "24px",
  "grid-offset": "0px",
} as const;

/** The frame's measures in px. */
export const layout = {
  sidebar: 232,
  "sidebar-min": 200,
  "sidebar-max": 320,
  rail: 56,
  bar: 56,
  "bar-phone": 52,
  content: 1040,
  measure: 680,
  "page-width": 794,
  "page-height": 1123,
  row: 76,
  "row-phone": 64,
} as const;

/** Widths where the frame changes, in px. Media queries cannot read custom properties, so these are constants. */
export const breakpoints = {
  tablet: 768,
  computer: 1100,
} as const;

/** Durations and easing. All durations become 0 under reduced motion. */
export const motion = {
  card: "140ms",
  panel: "160ms",
  sheet: "200ms",
  "tooltip-delay": "400ms",
  ease: "cubic-bezier(0.2, 0, 0, 1)",
} as const;

/** Stacking order. */
export const layer = {
  bar: 10,
  panel: 20,
  veil: 30,
  sheet: 40,
  menu: 50,
  tooltip: 60,
  confirmation: 70,
} as const;

/** The CSS custom property for a token. */
export const cssVar = {
  color: (role: ColorRole) => `--basis-color-${role}`,
  type: (role: TypeRole) => `--basis-type-${role}`,
  space: (step: (typeof space)[number]) => `--basis-space-${step}`,
} as const;

export const tokens = { color, font, type, space, size, shape, layout, breakpoints, motion, layer } as const;
export default tokens;
