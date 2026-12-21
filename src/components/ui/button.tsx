import type { ComponentProps } from "react";
import { StatusDot } from "@/components/brand/status-dot";

const base =
  "btn dot-trigger inline-flex min-h-12 items-center justify-center gap-3 rounded-[8px] px-6 py-3 type-strong text-center leading-tight";

const variants = {
  primary: "bg-firuz text-oud hover:bg-firuz-bright",
  dark: "bg-oud text-plaster hover:bg-oud-soft",
  quiet: "border border-current/35 hover:border-current",
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "primary", className = "") =>
  `${base} ${variants[variant]} ${className}`;

/** A link styled as a button. The dot fills on hover, the way a claim becomes verified. */
export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { variant?: ButtonVariant }) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
      <StatusDot size={13} />
    </a>
  );
}
