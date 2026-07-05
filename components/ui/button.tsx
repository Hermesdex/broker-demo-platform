import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-white text-black hover:bg-neutral-200",
  secondary: "border border-neutral-700 bg-neutral-900 text-neutral-200 hover:bg-neutral-800",
  ghost: "text-neutral-300 hover:text-white",
};

export function Button({ className = "", variant = "primary", ...props }: ButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:ring-offset-2 focus:ring-offset-neutral-950 disabled:opacity-50";

  return (
    <button className={`${baseClass} ${variants[variant]} ${className}`} {...props} />
  );
}
