import { Button, Dialog, Field, Kbd, Text, TextInput } from "@basis-ui/react";
import { Search as SearchSign } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { url } from "../lib/url";

interface Found {
  url: string;
  title: string;
  excerpt: string;
}

interface Pagefind {
  init(): Promise<void>;
  options(options: { baseUrl: string }): Promise<void>;
  search(
    query: string,
  ): Promise<{ results: { data(): Promise<{ url: string; meta: { title?: string }; excerpt: string }> }[] }>;
}

let pagefind: Promise<Pagefind | null> | undefined;
function loadPagefind() {
  // Pagefind's index is written into the built site; in development there is none.
  pagefind ??= import(/* @vite-ignore */ `${location.origin}${url("/pagefind/pagefind.js")}`)
    .then(async (module: Pagefind) => {
      await module.options({ baseUrl: url("/") });
      await module.init();
      return module;
    })
    .catch(() => null);
  return pagefind;
}

/** Search the site, in a dialog. Opened by its button or by the slash key. */
export default function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Found[]>([]);
  const [state, setState] = useState<"idle" | "searching" | "none" | "unavailable">("idle");
  const latest = useRef("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, select, [contenteditable]");
      if (event.key === "/" && !typing && !open) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    latest.current = query;
    if (!query.trim()) {
      setFound([]);
      setState("idle");
      return;
    }
    setState("searching");
    const timer = setTimeout(async () => {
      const engine = await loadPagefind();
      if (!engine) return setState("unavailable");
      const result = await engine.search(query);
      const data = await Promise.all(result.results.slice(0, 8).map((item) => item.data()));
      if (latest.current !== query) return;
      setFound(data.map((item) => ({ url: item.url, title: item.meta.title ?? item.url, excerpt: item.excerpt })));
      setState(data.length ? "idle" : "none");
    }, 120);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <>
      <Button
        className="site-search"
        size="bar"
        icon={<SearchSign />}
        onClick={() => setOpen(true)}
        tooltip="Search the documentation"
      >
        <span className="site-search-word">Search</span> <Kbd>/</Kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title="Search" width={560}>
        <div className="site-search-body">
          <Field label="Words to find">
            <TextInput
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              autoFocus
            />
          </Field>
          <div aria-live="polite">
            {state === "none" && <Text tone="quiet">Nothing found for “{query}”.</Text>}
            {state === "unavailable" && (
              <Text tone="quiet">Search works on the built site; it is written when the site is built.</Text>
            )}
          </div>
          {found.length > 0 && (
            <ol className="site-search-results">
              {found.map((item) => (
                <li key={item.url}>
                  <a href={item.url} className="site-search-result">
                    <span className="site-search-title">{item.title}</span>
                    {/* Pagefind's excerpt is this site's own text with the found words in <mark>. */}
                    {/* biome-ignore lint/security/noDangerouslySetInnerHtml: the excerpt comes from the site's own index */}
                    <span className="site-search-excerpt" dangerouslySetInnerHTML={{ __html: item.excerpt }} />
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      </Dialog>
    </>
  );
}
