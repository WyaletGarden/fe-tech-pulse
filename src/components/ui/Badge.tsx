import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "default" | "info";
};

const variantStyles = {
  default: "bg-gray-100 text-gray-700",
  info: "bg-blue-100 text-blue-700",
} satisfies Record<NonNullable<BadgeProps["variant"]>, string>;

export default function Badge({
  children,
  variant = "default",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}