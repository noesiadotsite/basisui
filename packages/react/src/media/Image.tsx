"use client";
import {
  type CSSProperties,
  forwardRef,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../internal/cx.js";
import { SignImage } from "../internal/signs.js";
import { useBasis } from "../provider/BasisProvider.js";

type ImageState = "loading" | "loaded" | "failed";

/** Watches one picture: waiting, shown, or failed. Catches a picture that finished before hydration. */
function useImageState(src: string | undefined) {
  const [state, setState] = useState<ImageState>("loading");
  const img = useRef<HTMLImageElement>(null);
  // A new source starts again.
  useEffect(() => {
    const element = img.current;
    if (!src) setState("failed");
    else if (element?.complete) setState(element.naturalWidth > 0 ? "loaded" : "failed");
    else setState("loading");
  }, [src]);
  return {
    img,
    state,
    onLoad: () => setState("loaded"),
    onError: () => setState("failed"),
  };
}

export interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "children"> {
  /** Where the picture is. */
  src: string;
  /** What the picture shows. Empty only when it is decoration. */
  alt: string;
  /** Width over height, held while the picture loads: 4 / 3, 16 / 9. */
  ratio?: number;
  /** `cover` fills the ratio and crops; `contain` shows all of it on the paper. */
  fit?: "cover" | "contain";
  /** Words under the picture; it then becomes a `figure`. */
  caption?: ReactNode;
  /** A 1 px line around it. */
  framed?: boolean;
}

/** A picture that holds its place while it loads, and says so plainly when it cannot be shown. */
export const Image = forwardRef<HTMLElement, ImageProps>(function Image(
  { src, alt, ratio, fit = "cover", caption, framed = false, className, style, onLoad, onError, ...rest },
  ref,
) {
  const { labels } = useBasis();
  const { img, state, onLoad: loaded, onError: failed } = useImageState(src);
  const box: CSSProperties = ratio ? { ...style, aspectRatio: String(ratio) } : { ...(style ?? {}) };
  const Root = caption ? "figure" : "div";
  return (
    <Root
      // biome-ignore lint/suspicious/noExplicitAny: figure or div
      ref={ref as any}
      className={cx("basis-image", className)}
      data-state={state}
      data-framed={framed || undefined}
      data-ratio={ratio ? "" : undefined}
      data-fit={fit}
    >
      <span className="basis-image-box" style={box}>
        {state === "failed" ? (
          <span
            className="basis-image-failed"
            role="img"
            aria-label={alt ? `${alt}. ${labels.imageFailed}` : labels.imageFailed}
          >
            <SignImage size={20} />
            {alt && <span className="basis-image-alt">{alt}</span>}
          </span>
        ) : (
          <img
            ref={img}
            src={src}
            alt={alt}
            className="basis-image-picture"
            onLoad={(event) => {
              loaded();
              onLoad?.(event);
            }}
            onError={(event) => {
              failed();
              onError?.(event);
            }}
            {...rest}
          />
        )}
      </span>
      {caption && <figcaption className="basis-image-caption">{caption}</figcaption>}
    </Root>
  );
});

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** A picture of the person; without one, or if it fails, the initials of the name. */
  src?: string;
  /** The person's name: the avatar's name, and where the initials come from. */
  name: string;
  /** In pixels. */
  size?: 24 | 32 | 40 | 56;
}

/** Two letters from a name: "Ada Lovelace" → "AL", "Plato" → "P". */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return (first + last).toLocaleUpperCase();
}

/** A person, as a true circle: their picture, or their initials in mono. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, name, size = 40, className, ...rest },
  ref,
) {
  const { img, state, onLoad, onError } = useImageState(src);
  const picture = src && state !== "failed";
  return (
    <span
      ref={ref}
      className={cx("basis-avatar", className)}
      data-size={size}
      data-state={picture ? state : "initials"}
      role="img"
      aria-label={name}
      {...rest}
    >
      {picture ? (
        <img ref={img} src={src} alt="" className="basis-avatar-picture" onLoad={onLoad} onError={onError} />
      ) : (
        <span className="basis-avatar-initials" aria-hidden="true">
          {initialsOf(name)}
        </span>
      )}
    </span>
  );
});
