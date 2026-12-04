"use client";
import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Tooltip } from "./Tooltip.js";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * `main` is the one blue action; `line` the ordinary one; `quiet` has no edge; `fault` deletes.
   * @default "line"
   */
  variant?: "main" | "line" | "quiet" | "fault";
  /** `regular` is 40 px; `bar` is 36 px, for bars and panels. Both rise to 44 px on touch. */
  size?: "regular" | "bar";
  /** One icon, before the words. */
  icon?: ReactNode;
  /** Pressed while what it opens is open. */
  pressed?: boolean;
  /** The full phrase, when the button carries only one or two words. */
  tooltip?: string;
  /** Working: announced, and presses are ignored. */
  busy?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "line",
    size = "regular",
    icon,
    pressed,
    tooltip,
    busy = false,
    type = "button",
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  const button = (
    <button
      ref={ref}
      type={type}
      className={cx("basis-button", className)}
      data-variant={variant}
      data-size={size}
      aria-pressed={pressed}
      aria-busy={busy || undefined}
      onClick={busy ? (event) => event.preventDefault() : onClick}
      {...rest}
    >
      {icon && <span className="basis-button-icon">{icon}</span>}
      {children !== undefined && children !== null && <span className="basis-button-words">{children}</span>}
    </button>
  );
  return tooltip ? <Tooltip content={tooltip}>{button}</Tooltip> : button;
});
