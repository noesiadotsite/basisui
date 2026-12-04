"use client";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { type PointerEvent, type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";
import { useBasis } from "../provider/BasisProvider.js";

export interface TooltipProps {
  /** The full words. */
  content: ReactNode;
  /** Where it opens, beside the element; it turns if there is no room. */
  side?: "bottom" | "top" | "left" | "right";
  /** The element it describes. It must accept a ref and pointer events. */
  children: ReactElement;
}

const LONG_PRESS = 500;
const TOUCH_SHOWN = 1500;

/**
 * The full words of a sign or a short button: after 400 ms under a mouse, on keyboard
 * focus, and on a long press on touch.
 */
export function Tooltip({ content, side = "bottom", children }: TooltipProps) {
  const { portal } = useBasis();
  const [open, setOpen] = useState(false);
  const press = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hide = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    () => () => {
      clearTimeout(press.current);
      clearTimeout(hide.current);
    },
    [],
  );
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType !== "touch") return;
    clearTimeout(press.current);
    press.current = setTimeout(() => {
      setOpen(true);
      clearTimeout(hide.current);
      hide.current = setTimeout(() => setOpen(false), TOUCH_SHOWN);
    }, LONG_PRESS);
  };
  const cancelPress = () => clearTimeout(press.current);
  return (
    <TooltipPrimitive.Provider delayDuration={400} skipDelayDuration={200}>
      <TooltipPrimitive.Root open={open} onOpenChange={setOpen}>
        <TooltipPrimitive.Trigger
          asChild
          onPointerDown={onPointerDown}
          onPointerUp={cancelPress}
          onPointerCancel={cancelPress}
        >
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal container={portal ?? undefined}>
          <TooltipPrimitive.Content className="basis-tooltip" side={side} sideOffset={6} collisionPadding={8}>
            {content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
