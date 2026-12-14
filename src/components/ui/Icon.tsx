import type { ReactNode } from "react";

export type IconName =
  | "arrowLeft"
  | "arrowRight"
  | "bookmark"
  | "close"
  | "eye"
  | "menu"
  | "search"
  | "thumbDown"
  | "thumbUp"
  | "warning";

const iconPaths: Record<IconName, ReactNode> = {
  arrowLeft: <path d="m14.5 5-7 7 7 7M8 12h12" />,
  arrowRight: <path d="m9.5 5 7 7-7 7M16 12H4" />,
  bookmark: <path d="M6.5 4.75h11a1 1 0 0 1 1 1v14L12 16.2l-6.5 3.55v-14a1 1 0 0 1 1-1Z" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  eye: (
    <>
      <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  thumbDown: <path d="M7.5 4H19v11h-4.2L10 20v-5H6.5a2 2 0 0 1-2-2l1-7a2 2 0 0 1 2-2ZM19 7h2v6h-2" />,
  thumbUp: <path d="M7.5 20H19V9h-4.2L10 4v5H6.5a2 2 0 0 0-2 2l1 7a2 2 0 0 0 2 2ZM19 17h2v-6h-2" />,
  warning: (
    <>
      <path d="M12 3.5 21 20H3L12 3.5Z" />
      <path d="M12 9v5M12 17.2h.01" />
    </>
  ),
};

type IconProps = {
  name: IconName;
  className?: string;
};

export default function Icon({ name, className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  );
}
