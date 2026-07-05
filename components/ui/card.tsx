import React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-neutral-800 bg-neutral-900/60 text-neutral-100 ${className}`}
      {...props}
    />
  );
}
