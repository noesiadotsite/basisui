"use client";
import { forwardRef, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Button, type ButtonProps } from "./Button.js";
import { Tooltip } from "./Tooltip.js";

export interface IconButtonProps extends Omit<ButtonProps, "icon" | "tooltip" | "children" | "aria-label"> {
  /** The full words: the button's name and its tooltip. Required. */
  label: string;
  /** The icon. */
  children: ReactNode;
  /** @default "quiet" */
  variant?: "quiet" | "line" | "main" | "fault";
}

/** A sign alone: 36 px square (44 px on touch), with its words as the tooltip. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, children, variant = "quiet", className, ...rest },
  ref,
) {
  return (
    <Tooltip content={label}>
      <Button
        ref={ref}
        variant={variant}
        className={cx("basis-icon-button", className)}
        aria-label={label}
        icon={children}
        {...rest}
      />
    </Tooltip>
  );
});
