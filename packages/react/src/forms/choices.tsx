"use client";
import {
  type ForwardedRef,
  forwardRef,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
} from "react";
import { cx } from "../internal/cx.js";
import { SignCheck, SignMinus } from "../internal/signs.js";
import { Label } from "../text/Text.js";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** The words beside the box; pressing them presses the box. */
  label: ReactNode;
  /** Some of what it stands for is chosen. */
  indeterminate?: boolean;
}

function useCheckbox(indeterminate: boolean, forwarded: ForwardedRef<HTMLInputElement>) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(forwarded, () => input.current as HTMLInputElement);
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return input;
}

/** An 18 px square box; checked, it is blue with the kit's white check. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, className, style, ...rest },
  ref,
) {
  const input = useCheckbox(indeterminate, ref);
  return (
    <label className={cx("basis-checkbox", className)} style={style} data-disabled={rest.disabled || undefined}>
      <span className="basis-checkbox-box">
        <input ref={input} type="checkbox" className="basis-checkbox-input" {...rest} />
        <SignCheck className="basis-checkbox-check" size={14} strokeWidth={2.25} />
        <SignMinus className="basis-checkbox-minus" size={14} strokeWidth={2.25} />
      </span>
      <span className="basis-checkbox-words">{label}</span>
    </label>
  );
});

/** A checkbox whose whole bordered box is the target. */
export const CheckCard = forwardRef<HTMLInputElement, CheckboxProps>(function CheckCard({ className, ...rest }, ref) {
  return <Checkbox ref={ref} className={cx("basis-check-card", className)} {...rest} />;
});

export interface RadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** The name of the choice, drawn as its legend. */
  label: ReactNode;
  /** The inputs' name, for a form; made for you when absent. */
  name?: string;
  /** The chosen option's value. */
  value: string;
  /** Called with the newly chosen value. */
  onValueChange(value: string): void;
  /** The choices, in order. */
  options: RadioOption[];
  /** Options stacked, or in one row. */
  orientation?: "vertical" | "horizontal";
  /** No option can be chosen. */
  disabled?: boolean;
  /** Added to the root element. */
  className?: string;
}

/** Native radios in a group with its legend. A radio is a true circle. */
export function RadioGroup({
  label,
  name,
  value,
  onValueChange,
  options,
  orientation = "vertical",
  disabled,
  className,
}: RadioGroupProps) {
  const made = useId();
  const group = name ?? `basis-radio-${made}`;
  return (
    <fieldset className={cx("basis-radio-group", className)} data-orientation={orientation} disabled={disabled}>
      <legend className="basis-field-label">{label}</legend>
      <div className="basis-radio-options">
        {options.map((option) => (
          <label key={option.value} className="basis-radio" data-disabled={option.disabled || undefined}>
            <input
              type="radio"
              className="basis-radio-input"
              name={group}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => onValueChange(option.value)}
            />
            <span className="basis-radio-words">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export interface SwitchProps {
  /** The words beside it, naming what it turns on. */
  label: ReactNode;
  /** On or off. */
  checked: boolean;
  /** Called with the new state. */
  onCheckedChange(checked: boolean): void;
  /** Cannot be turned. */
  disabled?: boolean;
  /** The switch's id; made for you when absent. */
  id?: string;
  /** Added to the root element. */
  className?: string;
}

/** On or off at once: a square track with a square knob. */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, checked, onCheckedChange, disabled, id, className },
  ref,
) {
  const made = useId();
  const switchId = id ?? `basis-switch-${made}`;
  return (
    <span className={cx("basis-switch", className)} data-disabled={disabled || undefined}>
      <button
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className="basis-switch-track"
        onClick={() => onCheckedChange(!checked)}
      >
        <span className="basis-switch-knob" />
      </button>
      <label className="basis-switch-words" htmlFor={switchId}>
        {label}
      </label>
    </span>
  );
});

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedProps<T extends string> {
  /** The name of the choice, read aloud. */
  label: string;
  /** The chosen value; its type is the type of every choice. */
  value: T;
  /** Called with the newly chosen value. */
  onValueChange(value: NoInfer<T>): void;
  /** The choices, in order. */
  options: SegmentedOption<NoInfer<T>>[];
  /** `regular` is 40 px; `bar` is 36 px, for bars and panels. Both rise to 44 px on touch. */
  size?: "regular" | "bar";
  /** Added to the root element. */
  className?: string;
}

/** A choice of several as a row of square cells, the chosen one blue. Arrow keys move the choice. */
export function Segmented<T extends string>({
  label,
  value,
  onValueChange,
  options,
  size = "regular",
  className,
}: SegmentedProps<T>) {
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const enabled = options.filter((option) => !option.disabled);
  const move = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      const step = keys[event.key];
      const at = enabled.findIndex((option) => option.value === value);
      let next: number | undefined;
      if (step !== undefined) next = (at + step + enabled.length) % enabled.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = enabled.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      const option = enabled[next];
      if (!option) return;
      onValueChange(option.value);
      cells.current[options.indexOf(option)]?.focus();
    },
    [enabled, options, value, onValueChange],
  );
  return (
    // A row of buttons with the radio pattern, as WAI-ARIA describes it.
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("basis-segmented", className)}
      data-size={size}
      onKeyDown={move}
    >
      {options.map((option, index) => {
        const chosen = option.value === value;
        return (
          // biome-ignore lint/a11y/useSemanticElements: the WAI-ARIA radio pattern on buttons; a native radio cannot be drawn as a cell
          <button
            key={option.value}
            ref={(element) => {
              cells.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={chosen}
            tabIndex={chosen ? 0 : -1}
            disabled={option.disabled}
            className="basis-segmented-cell"
            onClick={() => onValueChange(option.value)}
          >
            {option.icon && <span className="basis-button-icon">{option.icon}</span>}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export interface FieldsetProps {
  /** The section's name, drawn as a bracketed label. */
  legend: string;
  /** Its fields. */
  children: ReactNode;
  /** Added to the root element. */
  className?: string;
  /** Disables every field inside. */
  disabled?: boolean;
}

/** A section of a form, opened by its bracketed label. */
export function Fieldset({ legend, children, className, disabled }: FieldsetProps) {
  return (
    <fieldset className={cx("basis-fieldset", className)} disabled={disabled}>
      <legend className="basis-fieldset-legend">
        <Label>{legend}</Label>
      </legend>
      <div className="basis-fieldset-body">{children}</div>
    </fieldset>
  );
}
