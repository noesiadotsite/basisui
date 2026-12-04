"use client";
import { forwardRef, type HTMLAttributes, type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { Label } from "../text/Text.js";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** A bracketed label at its head; it also names the card as a region. */
  label?: string;
  /** What it holds. */
  children: ReactNode;
}

/** A panel on the ground: 1 px line, 24 px inside. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card({ label, className, children, ...rest }, ref) {
  const made = useId();
  const labelId = label ? `basis-card-${made}` : undefined;
  const Root = label ? "section" : "div";
  return (
    <Root
      // biome-ignore lint/suspicious/noExplicitAny: section or div
      ref={ref as any}
      className={cx("basis-card", className)}
      aria-labelledby={rest["aria-labelledby"] ?? labelId}
      {...rest}
    >
      {label && (
        <Label id={labelId} className="basis-card-label">
          {label}
        </Label>
      )}
      {children}
    </Root>
  );
});

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  /** A horizontal rule, or a vertical line between things in a row. */
  orientation?: "horizontal" | "vertical";
}

/** A hairline between groups: an `hr`, which is a separator, in either direction. */
export const Divider = forwardRef<HTMLHRElement, DividerProps>(function Divider(
  { orientation = "horizontal", className, ...rest },
  ref,
) {
  return (
    <hr
      ref={ref}
      className={cx("basis-divider", className)}
      data-orientation={orientation}
      aria-orientation={orientation === "vertical" ? "vertical" : undefined}
      {...rest}
    />
  );
});
