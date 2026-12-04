import { type ElementType, forwardRef, type HTMLAttributes } from "react";
import { cx } from "../internal/cx.js";

export interface GroundProps extends HTMLAttributes<HTMLElement> {
  /** `squared` draws the 24 px squared lines; `plain` is the paper alone. */
  pattern?: "squared" | "plain";
  /** The element drawn, `div` by default: `main` or `section` where that is what it is. */
  as?: ElementType;
}

/** The squared line ground: paper with 1 px lines every 24 px, both ways. */
export const Ground = forwardRef<HTMLElement, GroundProps>(function Ground(
  { pattern = "squared", as: Component = "div", className, ...rest },
  ref,
) {
  return <Component ref={ref} className={cx("basis-ground", className)} data-pattern={pattern} {...rest} />;
});
