// The site's address for a path inside it. The site is built at the root by default, and under a sub-path where it is
// hosted on one (GitHub Pages serves it at /basisui/): `BASE_PATH` sets it at build time, and every internal link,
// picture and the search index go through here.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function url(path: string) {
  return `${base}${path}`;
}
