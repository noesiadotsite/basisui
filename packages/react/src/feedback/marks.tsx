"use client";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Tooltip } from "../actions/Tooltip.js";
import { cx } from "../internal/cx.js";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** `accent` for something new, `fault` for an error, `ochre` for something still to do. */
  tone?: "plain" | "accent" | "fault" | "ochre";
  /** One to three words, or a count. */
  children: ReactNode;
}

/** A word in mono capitals inside a 1 px edge: NEW, DRAFT, 3 LEFT. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = "plain", className, ...rest },
  ref,
) {
  return <span ref={ref} className={cx("basis-badge", className)} data-tone={tone} {...rest} />;
});

export type MarkKind = "open" | "right" | "wrong" | "carried" | "unequal";

export interface MarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** `open` not yet marked, `right`, `wrong`, `carried` (right, given an earlier mistake) or `unequal` (the two sides differ). */
  kind: MarkKind;
  /** With a label the mark is an image with that name; without one it is decoration. */
  label?: string;
  /**
   * In pixels.
   * @default 18
   */
  size?: number;
}

// The five marks of a marked line, drawn on an 18 px square. Colours come from the CSS.
const markDrawings: Record<MarkKind, ReactNode> = {
  open: <circle className="basis-mark-ring" cx="9" cy="9" r="6.25" />,
  right: <path className="basis-mark-tick" d="M4 9.5l3.25 3.25L14 5.5" />,
  wrong: (
    <>
      <rect className="basis-mark-block" x="1.5" y="1.5" width="15" height="15" rx="1" />
      <path className="basis-mark-cross" d="M6 6l6 6M12 6l-6 6" />
    </>
  ),
  carried: (
    <>
      <rect className="basis-mark-dashed" x="1.5" y="1.5" width="15" height="15" rx="1" />
      <path className="basis-mark-tick" d="M5 9.25l2.75 2.75L13 6.5" />
    </>
  ),
  unequal: (
    <>
      <rect className="basis-mark-edge" x="1.5" y="1.5" width="15" height="15" rx="1" />
      <path className="basis-mark-sign" d="M5.5 7.25h7M5.5 10.75h7M11 4.75l-4 8.5" />
    </>
  ),
};

/** A mark beside a line of work: open, right, wrong, carried from an earlier mistake, or unequal. */
export const Mark = forwardRef<HTMLSpanElement, MarkProps>(function Mark(
  { kind, label, size = 18, className, style, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx("basis-mark", className)}
      data-kind={kind}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      style={style}
      {...rest}
    >
      <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
        {markDrawings[kind]}
      </svg>
    </span>
  );
});

export type StateKind = "right" | "wrong" | "todo";

export interface StateSignProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** `right`, `wrong` or `todo` (still to do). */
  kind: StateKind;
  /** Its name and its tooltip. */
  label: string;
  /**
   * In pixels.
   * @default 24
   */
  size?: number;
}

const stateDrawings: Record<StateKind, ReactNode> = {
  right: (
    <>
      <circle className="basis-state-ground" cx="12" cy="12" r="11" />
      <path className="basis-state-on" d="M7 12.5l3.25 3.25L17 9" />
    </>
  ),
  wrong: (
    <>
      <rect className="basis-state-ground" x="1.5" y="1.5" width="21" height="21" rx="2" />
      <path className="basis-state-on" d="M8 8l8 8M16 8l-8 8" />
    </>
  ),
  todo: (
    <>
      <circle className="basis-state-ring" cx="12" cy="12" r="10.25" />
      <path className="basis-state-line" d="M9.5 9.5a2.5 2.5 0 115 0c0 1.6-2.5 2-2.5 3.75" />
      <circle className="basis-state-dot" cx="12" cy="17" r="1" />
    </>
  ),
};

/** The state of a piece of work at a glance: right, wrong, or still to do. */
export const StateSign = forwardRef<HTMLSpanElement, StateSignProps>(function StateSign(
  { kind, label, size = 24, className, ...rest },
  ref,
) {
  return (
    <Tooltip content={label}>
      <span
        ref={ref}
        className={cx("basis-state-sign", className)}
        data-kind={kind}
        role="img"
        aria-label={label}
        {...rest}
      >
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {stateDrawings[kind]}
        </svg>
      </span>
    </Tooltip>
  );
});
