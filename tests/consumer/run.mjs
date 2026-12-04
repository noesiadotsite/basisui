// T8, consumers: the packed packages install into three clean applications, which type-check, build,
// and render every 0.1.0 component with the documented imports only. The Next.js build renders on the server.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("../..", import.meta.url).pathname;
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit", env: { ...process.env, CI: "1" } });

run("node", ["scripts/pack.mjs"], root);
const release = join(root, "release");
const tarballs = Object.fromEntries(
  readdirSync(release).map((file) => [
    file.includes("tokens") ? "@basis-ui/tokens" : "@basis-ui/react",
    join(release, file),
  ]),
);
const app = readFileSync(join(root, "tests/consumer/App.tsx"), "utf8");
const work = join(process.env.BASIS_CONSUMER_DIR ?? tmpdir(), "basis-ui-consumers");
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

const deps = (react) => ({
  "@basis-ui/tokens": `file:${tarballs["@basis-ui/tokens"]}`,
  "@basis-ui/react": `file:${tarballs["@basis-ui/react"]}`,
  react,
  "react-dom": react,
});
const tsconfig = {
  compilerOptions: {
    target: "ES2022",
    module: "ESNext",
    moduleResolution: "Bundler",
    jsx: "react-jsx",
    strict: true,
    skipLibCheck: false,
    noEmit: true,
    lib: ["ES2022", "DOM"],
    types: [],
  },
  include: ["src"],
};

// Each app is its own workspace root. The kit's own dependency on the tokens takes the packed tarball too, not the registry.
const ownWorkspace = (dir) =>
  writeFileSync(
    join(dir, "pnpm-workspace.yaml"),
    `packages:\n  - "."\noverrides:\n  "@basis-ui/tokens": "file:${tarballs["@basis-ui/tokens"]}"\nallowBuilds:\n  esbuild: true\nstrictDepBuilds: false\n`,
  );

function vite(name, react, types) {
  const dir = join(work, name);
  mkdirSync(join(dir, "src"), { recursive: true });
  ownWorkspace(dir);
  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify(
      {
        name,
        private: true,
        type: "module",
        scripts: { check: "tsc -p .", build: "vite build", ssr: "vite build --ssr src/server.tsx --outDir dist-ssr" },
        dependencies: deps(react),
        devDependencies: { vite: "^6.4", "@vitejs/plugin-react": "^4.7", typescript: "~5.9.3", ...types },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(dir, "tsconfig.json"),
    JSON.stringify({ ...tsconfig, compilerOptions: { ...tsconfig.compilerOptions, types: ["vite/client"] } }, null, 2),
  );
  writeFileSync(
    join(dir, "vite.config.js"),
    'import react from "@vitejs/plugin-react";\nexport default { plugins: [react()] };\n',
  );
  writeFileSync(
    join(dir, "index.html"),
    '<!doctype html><html lang="en"><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n',
  );
  writeFileSync(join(dir, "src/App.tsx"), app);
  writeFileSync(
    join(dir, "src/main.tsx"),
    'import { createRoot } from "react-dom/client";\nimport { App } from "./App";\ncreateRoot(document.getElementById("root")!).render(<App />);\n',
  );
  writeFileSync(
    join(dir, "src/server.tsx"),
    'import { renderToString } from "react-dom/server";\nimport { App } from "./App";\nexport const render = () => renderToString(<App />);\n',
  );
  return dir;
}

function next() {
  const dir = join(work, "next-app");
  mkdirSync(join(dir, "app"), { recursive: true });
  ownWorkspace(dir);
  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify(
      {
        name: "next-app",
        private: true,
        scripts: { build: "next build" },
        dependencies: { ...deps("^19.2.0"), next: "^16" },
        devDependencies: {
          typescript: "~5.9.3",
          "@types/react": "^19.2.0",
          "@types/react-dom": "^19.2.0",
          "@types/node": "^22",
        },
      },
      null,
      2,
    ),
  );
  writeFileSync(join(dir, "app/App.tsx"), `"use client";\n${app}`);
  writeFileSync(
    join(dir, "app/layout.tsx"),
    'export default function Layout({ children }: { children: React.ReactNode }) {\n  return (<html lang="en" data-basis-theme="light"><body>{children}</body></html>);\n}\n',
  );
  // The page is a server component that renders a server-rendered kit component and the client app.
  writeFileSync(
    join(dir, "app/page.tsx"),
    'import { Heading, Label } from "@basis-ui/react";\nimport { App } from "./App";\nexport default function Page() {\n  return (<><Label>Server</Label><Heading level="section">Rendered on the server</Heading><App /></>);\n}\n',
  );
  return dir;
}

const apps = [
  ["vite-react19", vite("vite-react19", "^19.2.0", { "@types/react": "^19.2.0", "@types/react-dom": "^19.2.0" })],
  ["vite-react18", vite("vite-react18", "~18.3.1", { "@types/react": "~18.3.0", "@types/react-dom": "~18.3.0" })],
  ["next-app", next()],
];

for (const [name, dir] of apps) {
  console.log(`\n— ${name}`);
  run("pnpm", ["install", "--prefer-offline", "--config.node-linker=isolated", "--fetch-timeout=1800000"], dir);
  if (name !== "next-app") run("pnpm", ["run", "check"], dir);
  run("pnpm", ["run", "build"], dir);
  if (name === "next-app") {
    const html = readFileSync(join(dir, ".next/server/app/index.html"), "utf8");
    for (const part of ["basis-label", "basis-heading", "basis-ground", "basis-upload-row"]) {
      if (!html.includes(part)) throw new Error(`next-app: the server-rendered page lacks ${part}`);
    }
  } else {
    if (!existsSync(join(dir, "dist/index.html"))) throw new Error(`${name}: no build`);
    // Render every component in Node with this consumer's own React.
    run("pnpm", ["run", "ssr"], dir);
    const html = execFileSync(
      "node",
      [
        "--input-type=module",
        "-e",
        'const m = await import("./dist-ssr/server.js"); process.stdout.write(m.render());',
      ],
      { cwd: dir, encoding: "utf8" },
    );
    for (const part of ["basis-ground", "basis-upload-row", "basis-segmented", "basis-avatar"]) {
      if (!html.includes(part)) throw new Error(`${name}: the rendered page lacks ${part}`);
    }
  }
}
cpSync(join(root, "tests/consumer/App.tsx"), join(work, "App.tsx"));
console.log(`\nT8: the three consumers install, type-check, build and render. (${work})`);
