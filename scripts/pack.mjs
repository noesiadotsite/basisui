// Packs both packages into release/, for the GitHub release.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "release");
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const pkg of ["tokens", "react"]) {
  execFileSync("pnpm", ["pack", "--pack-destination", out], { cwd: join(root, "packages", pkg), stdio: "inherit" });
}
console.log(readdirSync(out).join("\n"));
