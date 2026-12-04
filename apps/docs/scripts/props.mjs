// Writes src/generated/props.json: every component's own props, from the kit's TypeScript types
//. Props inherited from React's DOM types are left out; each page says they pass through.
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import docgen from "react-docgen-typescript";

const here = dirname(fileURLToPath(import.meta.url));
const kit = join(here, "../../../packages/react");
const sources = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".tsx")) sources.push(path);
  }
})(join(kit, "src"));

const parser = docgen.withCustomConfig(join(kit, "tsconfig.build.json"), {
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  shouldIncludePropTagMap: true,
  propFilter: (prop) =>
    !prop.parent?.fileName.includes("node_modules") &&
    !prop.declarations?.every((d) => d.fileName.includes("node_modules")),
});

const out = {};
for (const doc of parser.parse(sources)) {
  if (!/^[A-Z]/.test(doc.displayName) || doc.displayName.startsWith("Sign")) continue;
  out[doc.displayName] = Object.values(doc.props)
    .filter((prop) => prop.name !== "ref" && prop.name !== "key")
    .map((prop) => ({
      name: prop.name,
      // NoInfer only steers inference; readers see the type itself.
      type: (prop.type.raw ?? prop.type.name).replace(/\s+/g, " ").replace(/NoInfer<([^<>]+)>/g, "$1"),
      required: prop.required,
      // A written @default wins: the parser can take a default from the wrong component when two share a file.
      default:
        prop.tags?.default?.replace(/^"([^"]*)"$/, "$1") ??
        (prop.defaultValue?.value === undefined ? undefined : String(prop.defaultValue.value)),
      description: prop.description,
    }));
}
mkdirSync(join(here, "../src/generated"), { recursive: true });
writeFileSync(join(here, "../src/generated/props.json"), `${JSON.stringify(out, null, 2)}\n`);
console.log(`props for ${Object.keys(out).length} components: ${Object.keys(out).sort().join(", ")}`);
