"use client";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { SignEdit } from "../internal/signs.js";
import { useBasis } from "../provider/BasisProvider.js";

export interface EditableProps {
  /** The words at rest and the field's starting value. */
  value: string;
  /** Called once, with the new words, when the edit is kept: Enter, or leaving the field while `submitOnBlur` is on. */
  onValueChange(value: string): void;
  /** What is being edited, for the edit sign's words: "Edit {label}". */
  label: string;
  /** A `TextArea` instead of a single line; then Enter makes a new line and Ctrl or Cmd with Enter keeps. */
  multiline?: boolean;
  /** Shown at rest when the value is empty, and in the empty field. */
  placeholder?: string;
  /** Shown at rest, and cannot be opened. */
  disabled?: boolean;
  /** Leaving the field keeps what was typed. On by default. */
  submitOnBlur?: boolean;
  /** Added to the root element. */
  className?: string;
}

/**
 * Text edited where it stands. At rest it is the text with an edit sign; Enter, a click or
 * the sign opens a field in the same place. Enter keeps it (Ctrl or ⌘ with Enter when it has several lines), Escape
 * restores it, and focus returns to the text.
 */
export function Editable({
  value,
  onValueChange,
  label,
  multiline = false,
  placeholder,
  disabled,
  submitOnBlur = true,
  className,
}: EditableProps) {
  const { labels } = useBasis();
  const hintId = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const view = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const returning = useRef(false);
  // Closing removes the field, and some browsers then report a blur: only the first close counts.
  const open = useRef(false);

  useEffect(() => {
    if (editing) {
      field.current?.focus();
      field.current?.select();
    } else if (returning.current) {
      returning.current = false;
      view.current?.focus();
    }
  }, [editing]);

  const start = () => {
    if (disabled) return;
    open.current = true;
    setDraft(value);
    setEditing(true);
  };
  const finish = (keep: boolean) => {
    if (!open.current) return;
    open.current = false;
    returning.current = true;
    setEditing(false);
    if (keep && draft !== value) onValueChange(draft);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      finish(false);
    } else if (event.key === "Enter" && (!multiline || event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      finish(true);
    }
  };

  if (editing) {
    const shared = {
      ref: field,
      className: "basis-input basis-editable-field",
      value: draft,
      "aria-label": label,
      onChange: (event: { currentTarget: { value: string } }) => setDraft(event.currentTarget.value),
      onKeyDown,
      onBlur: () => finish(submitOnBlur),
    };
    return (
      <span className={cx("basis-editable", className)} data-editing="" data-multiline={multiline || undefined}>
        {multiline ? <textarea rows={3} {...shared} /> : <input type="text" {...shared} />}
      </span>
    );
  }
  return (
    <span className={cx("basis-editable", className)} data-multiline={multiline || undefined}>
      <button
        ref={view}
        type="button"
        className="basis-editable-view"
        aria-describedby={hintId}
        disabled={disabled}
        onClick={start}
      >
        <span className="basis-editable-text" data-empty={!value || undefined}>
          {value || placeholder}
        </span>
        <SignEdit className="basis-editable-sign" size={16} />
      </button>
      <span id={hintId} className="basis-hidden">
        {labels.edit(label)}
      </span>
    </span>
  );
}
