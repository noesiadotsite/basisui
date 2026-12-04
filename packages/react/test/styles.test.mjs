// T3, no stray values, and T7, motion. Read straight from the component stylesheets.
// Run by Node's own test runner, as the tokens' tests are.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";

const dir = new URL("../src/styles/", import.meta.url);
const sheets = readdirSync(dir)
  .filter((name) => name.endsWith(".css"))
  .map((name) => ({ name, css: readFileSync(new URL(name, dir), "utf8") }));

/** Each declaration with its line, comments removed. */
function declarations(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));
  const found = [];
  const stack = [];
  let buffer = "";
  let line = 1;
  let start = 1;
  for (const char of clean) {
    if (char === "\n") line += 1;
    if (char === "{") {
      const head = buffer.trim();
      stack.push(head.startsWith("@") ? head : undefined);
      buffer = "";
      start = line;
    } else if (char === "}") {
      if (buffer.trim()) push(buffer, start);
      stack.pop();
      buffer = "";
      start = line;
    } else if (char === ";") {
      push(buffer, start);
      buffer = "";
      start = line;
    } else {
      if (!buffer.trim()) start = line;
      buffer += char;
    }
  }
  function push(text, at) {
    const colon = text.indexOf(":");
    if (colon < 0) return;
    found.push({
      line: at,
      property: text.slice(0, colon).trim(),
      value: text.slice(colon + 1).trim(),
      atRule: stack.find((rule) => rule !== undefined),
    });
  }
  return found;
}

const colourLiteral =
  /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|\b(?:white|black|red|blue|green|grey|gray)\b/i;
const strayLength = /(?<![\w.-])-?(\d*\.?\d+)(px|rem|pt|ms|s)\b/g;

describe("no stray values (T3)", () => {
  for (const { name, css } of sheets) {
    it(`${name} takes colours and lengths from the tokens`, () => {
      const problems = [];
      for (const { line, property, value } of declarations(css)) {
        if (property.startsWith("--")) continue; // a component's named measure
        if (colourLiteral.test(value)) problems.push(`${name}:${line} colour ${property}: ${value}`);
        for (const match of value.matchAll(strayLength)) {
          const [, number, unit] = match;
          if (unit === "px" && Number(number) === 1) continue;
          if (Number(number) === 0) continue;
          problems.push(`${name}:${line} ${match[0]} in ${property}: ${value}`);
        }
      }
      assert.deepEqual(problems, []);
    });
  }
});

describe("motion (T7)", () => {
  const all = sheets.map(({ css }) => css).join("\n");
  it("times every transition and animation with a motion token, or stops it under reduced motion", () => {
    const loose = [];
    for (const { name, css } of sheets) {
      for (const { line, property, value, atRule } of declarations(css)) {
        if (!/^(transition|animation)(-duration)?$/.test(property) || value === "none") continue;
        if (atRule?.includes("prefers-reduced-motion")) continue;
        const durations = value.match(/var\(--basis-[\w-]+\)/g) ?? [];
        const timed = durations.some((v) => v.startsWith("var(--basis-motion-") || v === "var(--basis-progress-cycle)");
        if (!timed) loose.push(`${name}:${line} ${property}: ${value}`);
      }
    }
    assert.deepEqual(loose, []);
  });

  it("stops the one endless movement under reduced motion", () => {
    const reduced = all.match(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}/g) ?? [];
    assert.ok(reduced.some((block) => block.includes("basis-progress") && block.includes("animation: none")));
  });
});
