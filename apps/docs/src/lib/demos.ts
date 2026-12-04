// The code shown under an example is the example's own function, read from its demo file.
const sources = import.meta.glob("../demos/*.tsx", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

/** "forms:Help" → the source of `export function Help` in demos/forms.tsx, without the export keyword. */
export function sourceOf(id: string): string {
  const [file, name] = id.split(":");
  const text = sources[`../demos/${file}.tsx`];
  if (!text || !name) throw new Error(`No demo file for ${id}`);
  const start = text.indexOf(`export function ${name}(`);
  if (start < 0) throw new Error(`No demo ${id}`);
  const next = text.indexOf("\nexport function ", start + 1);
  return text
    .slice(start, next < 0 ? undefined : next)
    .replace(/^export function/, "function")
    .trim();
}

/** The kit imports a demo file uses, so a copied example runs as it is. */
export function importsOf(id: string): string {
  const [file] = id.split(":");
  const text = sources[`../demos/${file}.tsx`] ?? "";
  const code = sourceOf(id);
  const kit = text.match(/import \{([^}]+)\} from "@basis-ui\/react";/);
  const used = (kit?.[1] ?? "")
    .split(",")
    .map((name) => name.trim())
    .filter((name) => name && new RegExp(`\\b${name.replace(/^type /, "")}\\b`).test(code));
  return used.length ? `import { ${used.join(", ")} } from "@basis-ui/react";` : "";
}
