import type { ComponentType } from "react";

// Every example lives in src/demos; the page names it as "file:Function".
const modules = import.meta.glob("../demos/*.tsx", { eager: true }) as Record<string, Record<string, ComponentType>>;

export default function DemoHost({ id }: { id: string }) {
  const [file, name] = id.split(":");
  const Demo = name ? modules[`../demos/${file}.tsx`]?.[name] : undefined;
  if (!Demo) return <p>Missing example {id}</p>;
  return <Demo />;
}
