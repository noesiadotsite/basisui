// The kit's own signs: drawn on a 24 px grid with a 1.5 px stroke, round caps and joins,
// only where a component needs one. General icons come from the host.
import type { SVGProps } from "react";

type SignProps = SVGProps<SVGSVGElement> & { size?: number };

function Sign({ size = 16, children, ...rest }: SignProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const SignClose = (p: SignProps) => (
  <Sign {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Sign>
);
export const SignChevronDown = (p: SignProps) => (
  <Sign {...p}>
    <path d="M6 9l6 6 6-6" />
  </Sign>
);
export const SignChevronLeft = (p: SignProps) => (
  <Sign {...p}>
    <path d="M15 6l-6 6 6 6" />
  </Sign>
);
export const SignChevronRight = (p: SignProps) => (
  <Sign {...p}>
    <path d="M9 6l6 6-6 6" />
  </Sign>
);
export const SignCheck = (p: SignProps) => (
  <Sign {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </Sign>
);
export const SignMinus = (p: SignProps) => (
  <Sign {...p}>
    <path d="M6 12h12" />
  </Sign>
);
export const SignMore = (p: SignProps) => (
  <Sign {...p} fill="currentColor" stroke="none">
    <circle cx="5.5" cy="12" r="1.4" />
    <circle cx="12" cy="12" r="1.4" />
    <circle cx="18.5" cy="12" r="1.4" />
  </Sign>
);
export const SignEdit = (p: SignProps) => (
  <Sign {...p}>
    <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />
  </Sign>
);
export const SignUpload = (p: SignProps) => (
  <Sign {...p}>
    <path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M4 15v3.5A1.5 1.5 0 005.5 20h13a1.5 1.5 0 001.5-1.5V15" />
  </Sign>
);
export const SignImage = (p: SignProps) => (
  <Sign {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <circle cx="8.5" cy="10" r="1.5" />
    <path d="M21 16l-5-5-8.5 8" />
  </Sign>
);
export const SignNote = (p: SignProps) => (
  <Sign {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5" />
    <circle cx="12" cy="7.75" r="0.6" fill="currentColor" />
  </Sign>
);
export const SignTodo = (p: SignProps) => (
  <Sign {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.6-2.5 2-2.5 3.75" />
    <circle cx="12" cy="16.75" r="0.6" fill="currentColor" />
  </Sign>
);
export const SignFault = (p: SignProps) => (
  <Sign {...p}>
    <rect x="4" y="4" width="16" height="16" rx="1.5" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </Sign>
);
export const SignFile = (p: SignProps) => (
  <Sign {...p}>
    <path d="M14 3H7a1.5 1.5 0 00-1.5 1.5v15A1.5 1.5 0 007 21h10a1.5 1.5 0 001.5-1.5V7.5L14 3z" />
    <path d="M14 3v4.5h4.5" />
  </Sign>
);
