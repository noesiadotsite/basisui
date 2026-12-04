"use client";
import { AlertDialog as AlertPrimitive, Dialog as DialogPrimitive } from "radix-ui";
import { type CSSProperties, forwardRef, type ReactNode, useRef } from "react";
import { IconButton } from "../actions/IconButton.js";
import { cx } from "../internal/cx.js";
import { SignClose } from "../internal/signs.js";
import { useBasis } from "../provider/BasisProvider.js";

export interface DialogProps {
  /** Whether it is open. The host holds the state. */
  open: boolean;
  /** Called with `false` when it asks to close: the close sign, or Escape. */
  onOpenChange(open: boolean): void;
  /** Its name, at its head. */
  title: ReactNode;
  /** A sentence under the title, read when it opens. */
  description?: ReactNode;
  children?: ReactNode;
  /** The buttons at its foot, right-aligned. */
  actions?: ReactNode;
  /** In pixels, from 480 to 560; 520 by default. A phone always takes the full width. */
  width?: number;
  /** A choice that must be made: `alertdialog`, with no close sign. */
  alert?: boolean;
  /** Added to the sheet. */
  className?: string;
  /** Added to the sheet. */
  style?: CSSProperties;
}

const clampWidth = (width: number) => Math.min(560, Math.max(480, Math.round(width)));

/**
 * The raised sheet: centred over a veil, a 1 px ink line, focus held inside and given back
 * to the opener. The close sign or Escape closes it; a touch outside never does. On a phone it rises from the foot.
 */
export const Dialog = forwardRef<HTMLDivElement, DialogProps>(function Dialog(
  { open, onOpenChange, title, description, children, actions, width = 520, alert = false, className, style },
  ref,
) {
  const { labels, portal } = useBasis();
  const P = alert ? AlertPrimitive : DialogPrimitive;
  const sized = { ...style, ["--basis-dialog-width" as string]: `${clampWidth(width)}px` } as CSSProperties;
  const keepOpen = (event: Event) => event.preventDefault();
  // The opener is whatever had focus as the sheet opened; Radix gives focus back only to its own trigger.
  const opener = useRef<HTMLElement | null>(null);
  // Focus goes to the first thing to answer, never to the close sign, whose tooltip would open with the sheet.
  const focusFirst = (event: Event) => {
    const content = event.currentTarget as HTMLElement | null;
    if (!content) return;
    event.preventDefault();
    opener.current = content.ownerDocument.activeElement as HTMLElement | null;
    const target = content.querySelector<HTMLElement>(
      [".basis-dialog-body", ".basis-dialog-actions"]
        .map(
          (part) =>
            `${part} :is(input, textarea, select, button, a[href], [tabindex]):not(:disabled):not([tabindex="-1"])`,
        )
        .join(", "),
    );
    (target ?? content).focus();
  };
  const giveBack = (event: Event) => {
    event.preventDefault();
    if (opener.current?.isConnected) opener.current.focus();
    opener.current = null;
  };
  const body = (
    <>
      <div className="basis-dialog-head">
        <P.Title className="basis-dialog-title">{title}</P.Title>
        {!alert && (
          <DialogPrimitive.Close asChild>
            <IconButton size="bar" className="basis-dialog-close" label={labels.close}>
              <SignClose size={18} />
            </IconButton>
          </DialogPrimitive.Close>
        )}
      </div>
      {description && <P.Description className="basis-dialog-description">{description}</P.Description>}
      {children && <div className="basis-dialog-body">{children}</div>}
      {actions && <div className="basis-dialog-actions">{actions}</div>}
    </>
  );
  return (
    <P.Root open={open} onOpenChange={onOpenChange}>
      <P.Portal container={portal ?? undefined}>
        <P.Overlay className="basis-dialog-veil" />
        {alert ? (
          <AlertPrimitive.Content
            ref={ref}
            className={cx("basis-dialog", className)}
            data-alert=""
            style={sized}
            onOpenAutoFocus={focusFirst}
            onCloseAutoFocus={giveBack}
            {...(description ? {} : { "aria-describedby": undefined })}
          >
            {body}
          </AlertPrimitive.Content>
        ) : (
          <DialogPrimitive.Content
            ref={ref}
            className={cx("basis-dialog", className)}
            style={sized}
            onOpenAutoFocus={focusFirst}
            onCloseAutoFocus={giveBack}
            onPointerDownOutside={keepOpen}
            onInteractOutside={keepOpen}
            {...(description ? {} : { "aria-describedby": undefined })}
          >
            {body}
          </DialogPrimitive.Content>
        )}
      </P.Portal>
    </P.Root>
  );
});
