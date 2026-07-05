import React from "react";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "success" | "danger" | "warning" | "info";
};

const tones: Record<string, string> = {
  success: "border-green-500/30 bg-green-500/10 text-green-400",
  danger: "border-red-500/30 bg-red-500/10 text-red-400",
  warning: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
  info: "border-blue-500/30 bg-blue-500/10 text-blue-400",
};

export function Badge({ tone = "info", className = "", ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
      {...props}
    />
  );
}
