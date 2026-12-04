"use client";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { createContext, type ReactNode, useContext, useMemo } from "react";

/** Words heard only through assistive technology. Every visible word is a prop. */
export interface BasisLabels {
  close: string;
  remove(item: string): string;
  edit(item: string): string;
  uploading(name: string, percent: number): string;
  uploaded(name: string): string;
  failed(name: string): string;
  imageFailed: string;
}

export const englishLabels: BasisLabels = {
  close: "Close",
  remove: (item) => `Remove ${item}`,
  edit: (item) => `Edit ${item}`,
  uploading: (name, percent) => `Uploading ${name}, ${percent}%`,
  uploaded: (name) => `${name} uploaded`,
  failed: (name) => `${name} could not be uploaded`,
  imageFailed: "The image could not be shown",
};

interface BasisContextValue {
  labels: BasisLabels;
  portal: HTMLElement | null | undefined;
}

const BasisContext = createContext<BasisContextValue>({ labels: englishLabels, portal: undefined });

export interface BasisProviderProps {
  /** Replaces any of the English words heard through assistive technology. */
  labels?: Partial<BasisLabels>;
  /** Where dialogs and tooltips are placed. By default, the end of the document's body. */
  portal?: HTMLElement | null;
  children: ReactNode;
}

/** Optional. Sets the accessibility words and where overlays are placed, and shares one tooltip timer. */
export function BasisProvider({ labels, portal, children }: BasisProviderProps) {
  const value = useMemo(() => ({ labels: { ...englishLabels, ...labels }, portal }), [labels, portal]);
  return (
    <BasisContext.Provider value={value}>
      <TooltipPrimitive.Provider delayDuration={400} skipDelayDuration={200}>
        {children}
      </TooltipPrimitive.Provider>
    </BasisContext.Provider>
  );
}

export function useBasis(): BasisContextValue {
  return useContext(BasisContext);
}
