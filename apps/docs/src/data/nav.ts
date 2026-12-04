import { components, groups } from "./components";

export interface NavLink {
  href: string;
  label: string;
}
export interface NavSection {
  label: string;
  links: NavLink[];
}

export const nav: NavSection[] = [
  {
    label: "Start",
    links: [
      { href: "/", label: "Introduction" },
      { href: "/get-started/", label: "Get started" },
      { href: "/principles/", label: "Principles" },
    ],
  },
  {
    label: "Foundations",
    links: [
      { href: "/foundations/colour/", label: "Colour" },
      { href: "/foundations/type/", label: "Type" },
      { href: "/foundations/space-and-shape/", label: "Space and shape" },
      { href: "/foundations/ground/", label: "The squared ground" },
      { href: "/foundations/motion/", label: "Motion" },
      { href: "/foundations/signs-and-marks/", label: "Signs and marks" },
    ],
  },
  ...groups.map((group) => ({
    label: group,
    links: components
      .filter((entry) => entry.group === group)
      .map((entry) => ({ href: `/components/${entry.slug}/`, label: entry.name })),
  })),
  {
    label: "Patterns",
    links: [{ href: "/patterns/application-form/", label: "Application form" }],
  },
  {
    label: "About",
    links: [
      { href: "/components/", label: "Catalogue and releases" },
      { href: "/changelog/", label: "Changelog" },
    ],
  },
];
