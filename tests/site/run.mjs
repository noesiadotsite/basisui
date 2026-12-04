// The site's checks: T6 accessibility (axe on every page, the focus ring, 44 px under touch),
// T5 appearance (every page in light and dark at 1280, 820 and 390 px, against the approved pictures) and
// T7 motion (nothing moves under reduced motion). Run after `pnpm build:docs`.
//
//   node tests/site/run.mjs            check against tests/site/pictures; new pictures are written for approval
//   BROWSERS=chromium,webkit node …    the browsers to use (Chromium by default)
//   CHANNEL=chrome node …              Chromium from an installed browser (chrome, msedge) instead of Playwright's own
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { chromium, firefox, webkit } from "playwright";

const root = new URL("../..", import.meta.url).pathname;
const site = join(root, "apps/docs/dist");
const pictures = join(root, "tests/site/pictures");
const fresh = join(root, "tests/site/pictures-new");
if (!existsSync(site)) throw new Error("Build the site first: pnpm build:docs");

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".png": "image/png",
};
const server = createServer((request, response) => {
  let path = join(site, decodeURIComponent(new URL(request.url ?? "/", "http://x").pathname));
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, "index.html");
  if (!existsSync(path)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
  createReadStream(path).pipe(response);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

/** Every page of the built site. */
const pages = [];
(function walk(dir, url) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (!["_astro", "pagefind", "specimens"].includes(name)) walk(path, `${url}${name}/`);
    } else if (name === "index.html") pages.push(url);
  }
})(site, "/");
pages.sort();

const problems = [];
const report = (line) => {
  problems.push(line);
  console.log(`  ✗ ${line}`);
};
const widths = [1280, 820, 390];
const themes = ["light", "dark"];
const engines = { chromium, firefox, webkit };
const browsers = (process.env.BROWSERS ?? "chromium").split(",");
const kitControls =
  ".basis-button, .basis-input, .basis-segmented-cell, .basis-checkbox, .basis-radio, .basis-switch, .basis-editable-view, .basis-upload-browse";

for (const browserName of browsers) {
  const engine = engines[browserName];
  if (!engine) throw new Error(`Unknown browser ${browserName}: use chromium, firefox or webkit`);
  const browser = await engine.launch(
    browserName === "chromium" && process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
  );
  console.log(`\n${browserName}: ${pages.length} pages`);

  for (const theme of themes) {
    for (const width of widths) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: theme,
        reducedMotion: "reduce",
      });
      await context.addInitScript((t) => localStorage.setItem("basis-theme", t), theme);
      const page = await context.newPage();
      page.on("pageerror", (error) => report(`${browserName} ${theme} ${width}: script error ${error.message}`));
      for (const path of pages) {
        await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const tag = `${path} ${theme} ${width}`;

        // T6: axe, at every width in both themes.
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        for (const violation of axe.violations) {
          report(`${tag}: axe ${violation.id} (${violation.nodes.length}) ${violation.nodes[0]?.target.join(" ")}`);
        }

        // T7: under reduced motion, nothing lasts longer than 0 ms.
        const moving = await page.evaluate(() =>
          [...document.querySelectorAll("*")]
            .map((element) => {
              const style = getComputedStyle(element);
              const long = (list) => list.split(",").some((value) => Number.parseFloat(value) > 0);
              const transition = style.transitionProperty !== "none" && long(style.transitionDuration);
              const animation = style.animationName !== "none" && long(style.animationDuration);
              return transition || animation ? element.className.toString().slice(0, 60) : null;
            })
            .filter(Boolean),
        );
        if (moving.length)
          report(`${tag}: moves under reduced motion: ${[...new Set(moving)].slice(0, 5).join(" | ")}`);

        // T5: the approved picture of every example on the page.
        if (browserName === "chromium") {
          const specimens = await page.locator(".site-specimen").all();
          for (const [index, specimen] of specimens.entries()) {
            const name = `${path.replaceAll("/", "_").replace(/^_|_$/g, "") || "index"}-${index + 1}-${theme}-${width}.png`;
            const shot = await specimen.screenshot({ animations: "disabled" });
            const approved = join(pictures, name);
            if (existsSync(approved) && readFileSync(approved).equals(shot)) continue;
            mkdirSync(fresh, { recursive: true });
            writeFileSync(join(fresh, name), shot);
            if (existsSync(approved))
              report(
                `${tag}: example ${index + 1} differs from its approved picture (tests/site/pictures-new/${name})`,
              );
          }
        }
      }
      await context.close();
    }
  }

  // T6: every focusable part shows the ring, on the pages that hold the most controls.
  const focusContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const focusPage = await focusContext.newPage();
  for (const path of ["/patterns/application-form/", "/components/button/", "/components/segmented/"]) {
    await focusPage.goto(`${base}${path}`, { waitUntil: "networkidle" });
    for (let step = 0; step < 60; step += 1) {
      await focusPage.keyboard.press("Tab");
      const ring = await focusPage.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        const card = element.closest(".basis-check-card");
        const outer = card ? getComputedStyle(card) : style;
        const width = Math.max(Number.parseFloat(style.outlineWidth) || 0, Number.parseFloat(outer.outlineWidth) || 0);
        const shown = style.outlineStyle !== "none" || outer.outlineStyle !== "none";
        return {
          shown: shown && width >= 2,
          what: `${element.tagName.toLowerCase()}.${element.className.toString().split(" ")[0]}`,
        };
      });
      if (ring && !ring.shown) report(`${path}: no focus ring on ${ring.what}`);
    }
  }
  await focusContext.close();

  // T6: under a coarse pointer, every control of the kit is 44 px or more.
  const touch = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: browserName !== "firefox",
  });
  const touchPage = await touch.newPage();
  for (const path of pages.filter((p) => p.startsWith("/components/") || p.startsWith("/patterns/"))) {
    await touchPage.goto(`${base}${path}`, { waitUntil: "networkidle" });
    const small = await touchPage.evaluate((selector) => {
      if (!matchMedia("(pointer: coarse)").matches) return ["the pointer is not coarse"];
      return [...document.querySelectorAll(selector)]
        .filter((element) => element.closest(".site-main") && element.getClientRects().length)
        .map((element) => ({ element, box: element.getBoundingClientRect() }))
        .filter(({ box }) => box.height < 44 - 0.5)
        .map(({ element, box }) => `${element.className.toString().split(" ")[0]} ${Math.round(box.height)} px`);
    }, kitControls);
    if (small.length) report(`${path}: under 44 px on touch: ${[...new Set(small)].join(", ")}`);
  }
  await touch.close();
  await browser.close();
}

server.close();
const newPictures = existsSync(fresh) ? readdirSync(fresh).length : 0;
console.log(
  `\n${problems.length ? `${problems.length} problems` : "No problems"}.${newPictures ? ` ${newPictures} pictures in tests/site/pictures-new await approval (move them to tests/site/pictures).` : ""}`,
);
process.exit(problems.length ? 1 : 0);
