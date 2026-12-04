"use client";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { IconButton } from "../actions/IconButton.js";
import { cx } from "../internal/cx.js";
import { SignClose, SignFault, SignNote, SignTodo } from "../internal/signs.js";
import { useBasis } from "../provider/BasisProvider.js";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** `note` tells, `fault` says what went wrong, `todo` asks for something not yet done, `plain` is neutral. */
  tone?: "note" | "fault" | "todo" | "plain";
  /** A short first line, in strong type. */
  title?: ReactNode;
  /** What it says. */
  children: ReactNode;
  /** A button or link that answers it. */
  action?: ReactNode;
  /** Shows the close sign. */
  onDismiss?(): void;
}

const signs = { note: SignNote, fault: SignFault, todo: SignTodo, plain: SignNote } as const;

/** One block in place, in its tone's ground and line. A fault is announced at once; the others politely. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { tone = "note", title, children, action, onDismiss, className, ...rest },
  ref,
) {
  const { labels } = useBasis();
  const Sign = signs[tone];
  return (
    <div
      ref={ref}
      role={tone === "fault" ? "alert" : "status"}
      className={cx("basis-alert", className)}
      data-tone={tone}
      {...rest}
    >
      <Sign className="basis-alert-sign" size={16} />
      <div className="basis-alert-body">
        {title && <p className="basis-alert-title">{title}</p>}
        <div className="basis-alert-words">{children}</div>
        {action && <div className="basis-alert-action">{action}</div>}
      </div>
      {onDismiss && (
        <IconButton size="bar" className="basis-alert-close" label={labels.close} onClick={onDismiss}>
          <SignClose size={16} />
        </IconButton>
      )}
    </div>
  );
});
