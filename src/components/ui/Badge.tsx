import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "default" | "info";
};

const variantStyles = {
  default: "border border-outline-variant bg-surface-container text-on-surface-variant",
  info: "bg-primary-fixed text-primary",
} satisfies Record<NonNullable<BadgeProps["variant"]>, string>;

export default function Badge({
  children,
  variant = "default",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-button px-2 py-0.5 text-label-sm ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
