"use client";
import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cx } from "../internal/cx.js";
import { SignChevronDown } from "../internal/signs.js";
import { useField } from "./Field.js";

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Draws the red edge and sets `aria-invalid`. Inside a `Field` with an error it is set for you. */
  invalid?: boolean;
}

/** One line of text: 40 px, a 1 px strong line, the 2 px blue ring when focused. */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { invalid, className, type = "text", ...rest },
  ref,
) {
  const { invalid: isInvalid, ...field } = useField({ ...rest, invalid });
  return (
    <input
      ref={ref}
      type={type}
      className={cx("basis-input", className)}
      data-invalid={isInvalid || undefined}
      {...rest}
      {...field}
    />
  );
});

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Draws the red edge and sets `aria-invalid`. Inside a `Field` with an error it is set for you. */
  invalid?: boolean;
}

/** Long answers. Four rows by default; it grows by its handle, downwards only. */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { invalid, className, rows = 4, ...rest },
  ref,
) {
  const { invalid: isInvalid, ...field } = useField({ ...rest, invalid });
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cx("basis-input", "basis-textarea", className)}
      data-invalid={isInvalid || undefined}
      {...rest}
      {...field}
    />
  );
});

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Draws the red edge and sets `aria-invalid`. Inside a `Field` with an error it is set for you. */
  invalid?: boolean;
  children: ReactNode;
}

/** The native list, so phones keep their own pickers, with the kit's chevron drawn inside. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid, className, children, ...rest },
  ref,
) {
  const { invalid: isInvalid, ...field } = useField({ ...rest, invalid });
  return (
    <span className={cx("basis-select", className)} data-invalid={isInvalid || undefined}>
      <select ref={ref} className="basis-input basis-select-input" {...rest} {...field}>
        {children}
      </select>
      <SignChevronDown className="basis-select-chevron" size={16} />
    </span>
  );
});
