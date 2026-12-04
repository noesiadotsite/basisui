// T1 (the outputs equal the source) and T2 (contrast).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { type ColorRole, color } from "../src/tokens.ts";

const dist = new URL("../dist/", import.meta.url);
const css = await readFile(new URL("tokens.css", dist), "utf8");
const json = JSON.parse(await readFile(new URL("tokens.json", dist), "utf8"));

function block(selector: string): string {
  const at = css.indexOf(`${selector} {`);
  assert.ok(at >= 0, `tokens.css has ${selector}`);
  return css.slice(at, css.indexOf("}", at));
}

test("T1: every colour role has its light and dark value in tokens.css and tokens.json", () => {
  const light = block('[data-basis-theme="light"]');
  const dark = block('[data-basis-theme="dark"]');
  const root = block(":root");
  const system = block(':root:not([data-basis-theme="light"])');
  for (const [role, v] of Object.entries(color)) {
    assert.ok(root.includes(`--basis-color-${role}: ${v.light};`), `${role} light in :root`);
    assert.ok(light.includes(`--basis-color-${role}: ${v.light};`), `${role} in the light theme`);
    assert.ok(dark.includes(`--basis-color-${role}: ${v.dark};`), `${role} in the dark theme`);
    assert.ok(system.includes(`--basis-color-${role}: ${v.dark};`), `${role} in the system's dark`);
    assert.equal(json.color[role].$value, v.light);
    assert.equal(json.color[role].$extensions["org.basis-ui"].dark, v.dark);
  }
});

test("T1: motion becomes 0 under reduced motion, and controls rise to 44 px on a coarse pointer", () => {
  const reduced = css.slice(css.indexOf("prefers-reduced-motion"));
  for (const name of ["card", "panel", "sheet"]) assert.ok(reduced.includes(`--basis-motion-${name}: 0ms;`));
  const coarse = css.slice(css.indexOf("pointer: coarse"));
  assert.ok(coarse.includes("--basis-size-control: 44px;"));
  assert.ok(coarse.includes("--basis-size-sign: 44px;"));
});

function luminance(hex: string): number {
  const n = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => Number.parseInt(n.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [
    number,
    number,
    number,
  ];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
}

const grounds: ColorRole[] = ["paper", "panel", "sheet"];
const text: ColorRole[] = ["ink", "quiet", "faint", "accent", "accent-ink", "fault", "fault-ink", "ochre"];

for (const theme of ["light", "dark"] as const) {
  test(`T2: text roles reach 4.5:1 on paper, panel and sheet (${theme})`, () => {
    for (const fg of text)
      for (const bg of grounds) {
        const ratio = contrast(color[fg][theme], color[bg][theme]);
        assert.ok(ratio >= 4.5, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
      }
  });
  test(`T2: words on accent and fault, accent ink and fault ink on their grounds reach 4.5:1 (${theme})`, () => {
    const pairs: [ColorRole, ColorRole][] = [
      ["on-accent", "accent"],
      ["on-fault", "fault"],
      ["accent-ink", "accent-ground"],
      ["fault-ink", "fault-ground"],
      ["ochre", "ochre-ground"],
      ["ink", "accent-ground"],
      ["paper", "ink"],
    ];
    for (const [fg, bg] of pairs) {
      const ratio = contrast(color[fg][theme], color[bg][theme]);
      assert.ok(ratio >= 4.5, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
    }
  });
  test(`T2: control boundaries and the focus ring reach 3:1 (${theme})`, () => {
    for (const fg of ["line-strong", "accent"] as const)
      for (const bg of grounds) {
        const ratio = contrast(color[fg][theme], color[bg][theme]);
        assert.ok(ratio >= 3, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
      }
  });
}
