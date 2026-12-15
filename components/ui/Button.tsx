import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost";

const base =
  "group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] focus-visible:outline-2";
const variants: Record<Variant, string> = {
  primary: "bg-amber text-amber-ink hover:brightness-110",
  ghost: "border border-line-strong text-text hover:border-text hover:bg-surface-2",
};

export function ButtonLink({
  variant = "primary",
  children,
  className = "",
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <Magnetic>
      <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
        {children}
      </a>
    </Magnetic>
  );
}

export function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <Magnetic>
      <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
        {children}
      </button>
    </Magnetic>
  );
}
