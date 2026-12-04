import { type AnchorHTMLAttributes, type ElementType, forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx.js";

type Heading = "h1" | "h2" | "h3" | "h4";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** `title` is a place's title (32 px); `section` a section's (22 px). */
  level: "title" | "section";
  /**
   * The element, so the outline stays right whatever the size.
   * @default "h1" for a title, "h2" for a section
   */
  as?: Heading;
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { level, as, className, ...rest },
  ref,
) {
  const Component = as ?? (level === "title" ? "h1" : "h2");
  return <Component ref={ref} className={cx("basis-heading", className)} data-level={level} {...rest} />;
});

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /**
   * `body` 15 px, `strong` 15 px medium, `small` 13.5 px.
   * @default "body"
   */
  variant?: "body" | "strong" | "small";
  /**
   * The ink: `quiet` and `faint` for less, `accent`, `fault` and `ochre` for their meanings.
   * @default "ink"
   */
  tone?: "ink" | "quiet" | "faint" | "accent" | "fault" | "ochre";
  /**
   * The element.
   * @default "p"
   */
  as?: "p" | "span" | "div";
}

/** What the interface says, in Inter. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { variant = "body", tone = "ink", as: Component = "p", className, ...rest },
  ref,
) {
  return (
    <Component
      // biome-ignore lint/suspicious/noExplicitAny: the ref follows the element chosen by `as`
      ref={ref as any}
      className={cx("basis-text", className)}
      data-variant={variant}
      data-tone={tone}
      {...rest}
    />
  );
});

export interface ProseProps extends HTMLAttributes<HTMLDivElement> {
  /** Keeps the author's measure of 680 px. On by default. */
  measure?: boolean;
}

/** An author's text, in the serif. Never on the squared ground. */
export const Prose = forwardRef<HTMLDivElement, ProseProps>(function Prose(
  { measure = true, className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx("basis-prose", className)} data-measure={measure} {...rest} />;
});

export interface WorkTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * The element.
   * @default "h2"
   */
  as?: Heading;
}

/** The title of a work: a book, a lesson, an idea. */
export const WorkTitle = forwardRef<HTMLHeadingElement, WorkTitleProps>(function WorkTitle(
  { as: Component = "h2", className, ...rest },
  ref,
) {
  return <Component ref={ref} className={cx("basis-work-title", className)} {...rest} />;
});

export interface LabelProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** The words, written in sentence case; the label sets them in capitals. */
  children: string;
  /**
   * `accent` blue, or `quiet` grey.
   * @default "accent"
   */
  tone?: "accent" | "quiet";
  /**
   * The element.
   * @default "span"
   */
  as?: ElementType;
}

/** A label in mono capitals, in brackets: [ YOUR SHEET ]. The brackets are not read aloud. */
export const Label = forwardRef<HTMLElement, LabelProps>(function Label(
  { children, tone = "accent", as: Component = "span", className, ...rest },
  ref,
) {
  return (
    <Component ref={ref} className={cx("basis-label", className)} data-tone={tone} {...rest}>
      <span aria-hidden="true">[&nbsp;</span>
      {children}
      <span aria-hidden="true">&nbsp;]</span>
    </Component>
  );
});

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * `accent` blue, or `ink` for a link inside running text that should stay quiet.
   * @default "accent"
   */
  tone?: "accent" | "ink";
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { tone = "accent", className, ...rest },
  ref,
) {
  return <a ref={ref} className={cx("basis-link", className)} data-tone={tone} {...rest} />;
});

export const Kbd = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { children: ReactNode }>(function Kbd(
  { className, ...rest },
  ref,
) {
  return <kbd ref={ref} className={cx("basis-kbd", className)} {...rest} />;
});

export const Code = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { children: ReactNode }>(function Code(
  { className, ...rest },
  ref,
) {
  return <code ref={ref} className={cx("basis-code", className)} {...rest} />;
});
