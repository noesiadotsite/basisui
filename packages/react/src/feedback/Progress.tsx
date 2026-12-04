import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../internal/cx.js";

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
  /** From 0 to 1. Absent, the work has no known end and the line moves (it stands still under reduced motion). */
  value?: number;
  /** What is progressing, heard by assistive technology. */
  label: string;
}

/** A 2 px line on the hairline, filled in blue. */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { value, label, className, style, ...rest },
  ref,
) {
  const known = typeof value === "number" && Number.isFinite(value);
  const part = known ? Math.min(1, Math.max(0, value)) : 0;
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={known ? 0 : undefined}
      aria-valuemax={known ? 100 : undefined}
      aria-valuenow={known ? Math.round(part * 100) : undefined}
      className={cx("basis-progress", className)}
      data-state={known ? (part >= 1 ? "complete" : "loading") : "indeterminate"}
      style={known ? { ...style, ["--basis-progress" as string]: part } : style}
      {...rest}
    >
      <span className="basis-progress-fill" />
    </div>
  );
});
