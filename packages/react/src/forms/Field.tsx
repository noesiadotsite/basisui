"use client";
import { createContext, forwardRef, type HTMLAttributes, type ReactNode, useContext, useId } from "react";
import { cx } from "../internal/cx.js";

interface FieldContextValue {
  id: string;
  labelId: string;
  describedBy: string | undefined;
  invalid: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** The control inside a `Field` takes its id, description and invalid state from it. */
export function useField(props: {
  id?: string | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling" | undefined;
  invalid?: boolean | undefined;
}) {
  const field = useContext(FieldContext);
  const invalid = props.invalid ?? field?.invalid ?? false;
  const describedBy = [field?.describedBy, props["aria-describedby"]].filter(Boolean).join(" ") || undefined;
  return {
    id: props.id ?? field?.id,
    "aria-describedby": describedBy,
    "aria-invalid": props["aria-invalid"] ?? (invalid || undefined),
    invalid,
  };
}

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The control's name, above it. */
  label: ReactNode;
  /** Help under the field. */
  help?: ReactNode;
  /** What is wrong, under the field, in red. Its presence marks the control invalid. */
  error?: ReactNode;
  /** The id given to the control. Made for you when absent. */
  controlId?: string;
  /** The control: `TextInput`, `TextArea`, `Select`, or one of yours that calls `useField`. */
  children: ReactNode;
}

/** The id of the label of the `Field` around, for a control named by more than the label (the upload's browse button).
 * Kept out of `useField`, whose result is spread onto an element. Internal. */
export function useFieldLabelId() {
  return useContext(FieldContext)?.labelId;
}

/** A label above, the control, then its help and what is wrong. */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, help, error, controlId, className, children, ...rest },
  ref,
) {
  const made = useId();
  const id = controlId ?? `basis-field-${made}`;
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const labelId = `${id}-label`;
  const invalid = Boolean(error);
  return (
    <div ref={ref} className={cx("basis-field", className)} data-invalid={invalid || undefined} {...rest}>
      <label className="basis-field-label" htmlFor={id} id={labelId}>
        {label}
      </label>
      <FieldContext.Provider
        value={{ id, labelId, describedBy: [errorId, helpId].filter(Boolean).join(" ") || undefined, invalid }}
      >
        {children}
      </FieldContext.Provider>
      {error && (
        <p className="basis-field-error" id={errorId}>
          {error}
        </p>
      )}
      {help && (
        <p className="basis-field-help" id={helpId}>
          {help}
        </p>
      )}
    </div>
  );
});
