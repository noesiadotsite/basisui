// Writes tokens.css, ground.css, base.css, fonts.css and tokens.json from src/tokens.ts.
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { breakpoints, color, font, layer, layout, motion, shape, size, space, type } from "../src/tokens.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = `${root}dist/`;
await mkdir(`${dist}fonts`, { recursive: true });

const head = (what: string) => `/* Basis UI · ${what}. Generated from packages/tokens/src/tokens.ts. */\n`;
const typeValue = (t: (typeof type)[keyof typeof type]) =>
  `${t.weight} ${t.size}px/${t.lineHeight} var(--basis-font-${t.family})`;

function colours(theme: "light" | "dark", indent = "  "): string {
  return Object.entries(color)
    .map(([role, value]) => `${indent}--basis-color-${role}: ${value[theme]};`)
    .join("\n");
}

const constant = [
  ...Object.entries(font).map(([name, v]) => `  --basis-font-${name}: ${v.value};`),
  ...Object.entries(type).map(([role, t]) => `  --basis-type-${role}: ${typeValue(t)};`),
  ...Object.entries(type)
    .filter(([, t]) => "tracking" in t)
    .map(([role, t]) => `  --basis-tracking-${role}: ${(t as { tracking: string }).tracking};`),
  ...space.map((step) => `  --basis-space-${step}: ${step}px;`),
  ...Object.entries(size).map(([name, v]) => `  --basis-size-${name}: ${v}px;`),
  ...Object.entries(shape).map(([name, v]) => `  --basis-${name}: ${v};`),
  ...Object.entries(layout).map(([name, v]) => `  --basis-layout-${name}: ${v}px;`),
  ...Object.entries(motion).map(([name, v]) => `  --basis-${name === "ease" ? "ease" : `motion-${name}`}: ${v};`),
  ...Object.entries(layer).map(([name, v]) => `  --basis-layer-${name}: ${v};`),
].join("\n");

const reduced = Object.keys(motion)
  .filter((name) => name !== "ease" && name !== "tooltip-delay")
  .map((name) => `    --basis-motion-${name}: 0ms;`)
  .join("\n");

const tokensCss = `${head("tokens")}
:root {
  color-scheme: light;
${colours("light")}
${constant}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-basis-theme="light"]) {
    color-scheme: dark;
${colours("dark", "    ")}
  }
}

[data-basis-theme="light"] {
  color-scheme: light;
${colours("light")}
}

[data-basis-theme="dark"] {
  color-scheme: dark;
${colours("dark")}
}

@media (prefers-reduced-motion: reduce) {
  :root {
${reduced}
  }
}

@media (pointer: coarse) {
  :root {
    --basis-size-control: ${size["control-touch"]}px;
    --basis-size-control-bar: ${size["control-touch"]}px;
    --basis-size-sign: ${size["control-touch"]}px;
  }
}
`;

// The squared line ground: 1 px lines every 24 px, both ways, drawn with two gradients.
const groundCss = `${head("the squared line ground")}
.basis-ground {
  background-color: var(--basis-color-paper);
  background-image:
    linear-gradient(var(--basis-color-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--basis-color-grid) 1px, transparent 1px);
  background-size: var(--basis-grid-size) var(--basis-grid-size);
  background-position: var(--basis-grid-offset) var(--basis-grid-offset);
}
.basis-ground[data-pattern="plain"] {
  background-image: none;
}
`;

// An optional base: the page's face, colour and selection, inside a layer so any rule of the host wins.
const baseCss = `${head("base")}
@layer basis-base {
  *, *::before, *::after { box-sizing: border-box; }
  html {
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }
  body {
    margin: 0;
    font: var(--basis-type-body);
    color: var(--basis-color-ink);
    background-color: var(--basis-color-paper);
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: var(--basis-color-selection); }
  :focus-visible {
    outline: var(--basis-focus-width) solid var(--basis-color-accent);
    outline-offset: var(--basis-focus-offset);
  }
}
`;

const inter = [
  ["Regular", 400, "normal"],
  ["Medium", 500, "normal"],
  ["SemiBold", 600, "normal"],
  ["Bold", 700, "normal"],
  ["Italic", 400, "italic"],
  ["MediumItalic", 500, "italic"],
  ["SemiBoldItalic", 600, "italic"],
  ["BoldItalic", 700, "italic"],
] as const;
const face = (family: string, file: string, weight: string | number, style: string) =>
  `@font-face {\n  font-family: "${family}";\n  src: url("./fonts/${file}") format("woff2");\n  font-weight: ${weight};\n  font-style: ${style};\n  font-display: swap;\n}`;
const fontsCss = `${head("fonts, SIL Open Font License 1.1 (see FONTS.md)")}
${inter.map(([name, weight, style]) => face("Inter", `Inter-${name}.woff2`, weight, style)).join("\n")}
${face("Source Serif 4", "SourceSerif4-Latin-Variable.woff2", "200 900", "normal")}
${face("Source Serif 4", "SourceSerif4-Italic-Latin-Variable.woff2", "200 900", "italic")}
${face("JetBrains Mono", "JetBrainsMono-Latin-Variable.woff2", "100 800", "normal")}
`;

// W3C Design Tokens format. Modes are not part of the format yet, so the dark value travels in $extensions.
const json = {
  $description: "Basis UI tokens. Generated from packages/tokens/src/tokens.ts.",
  color: Object.fromEntries(
    Object.entries(color).map(([role, v]) => [
      role,
      {
        $type: "color",
        $value: v.light,
        $description: v.use,
        $extensions: { "org.basis-ui": { dark: v.dark } },
      },
    ]),
  ),
  font: Object.fromEntries(
    Object.entries(font).map(([name, v]) => [name, { $type: "fontFamily", $value: v.value, $description: v.use }]),
  ),
  type: Object.fromEntries(
    Object.entries(type).map(([role, t]) => [
      role,
      {
        $type: "typography",
        $value: {
          fontFamily: `{font.${t.family}}`,
          fontWeight: t.weight,
          fontSize: `${t.size}px`,
          lineHeight: t.lineHeight,
          letterSpacing: "tracking" in t ? t.tracking : "0",
        },
        $description: t.use,
      },
    ]),
  ),
  space: Object.fromEntries(space.map((s) => [String(s), { $type: "dimension", $value: `${s}px` }])),
  size: Object.fromEntries(Object.entries(size).map(([n, v]) => [n, { $type: "dimension", $value: `${v}px` }])),
  shape: Object.fromEntries(Object.entries(shape).map(([n, v]) => [n, { $value: v }])),
  layout: Object.fromEntries(Object.entries(layout).map(([n, v]) => [n, { $type: "dimension", $value: `${v}px` }])),
  breakpoints: Object.fromEntries(
    Object.entries(breakpoints).map(([n, v]) => [n, { $type: "dimension", $value: `${v}px` }]),
  ),
  motion: Object.fromEntries(
    Object.entries(motion).map(([n, v]) => [n, { $type: n === "ease" ? "cubicBezier" : "duration", $value: v }]),
  ),
  layer: Object.fromEntries(Object.entries(layer).map(([n, v]) => [n, { $type: "number", $value: v }])),
};

await writeFile(`${dist}tokens.css`, tokensCss);
await writeFile(`${dist}ground.css`, groundCss);
await writeFile(`${dist}base.css`, baseCss);
await writeFile(`${dist}fonts.css`, fontsCss);
await writeFile(`${dist}tokens.json`, `${JSON.stringify(json, null, 2)}\n`);
for (const file of await readdir(`${root}fonts`)) await copyFile(`${root}fonts/${file}`, `${dist}fonts/${file}`);
console.log("tokens: wrote tokens.css, ground.css, base.css, fonts.css, tokens.json and the fonts");
