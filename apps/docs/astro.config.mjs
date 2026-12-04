import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// The documentation site: static, MDX pages, React islands, styled with Basis UI only.
export default defineConfig({
  integrations: [react(), mdx()],
  markdown: { shikiConfig: { theme: "css-variables" } },
  build: { format: "directory" },
  trailingSlash: "ignore",
  vite: {
    server: { fs: { allow: ["../.."] } },
  },
});
