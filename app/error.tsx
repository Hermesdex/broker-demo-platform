"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-4 text-center">
      <h2 className="text-2xl font-bold text-foreground">Something went wrong!</h2>
      <p className="text-neutral-400">
        {error.message || "An unexpected error occurred."}
      </p>
      <button
        onClick={reset}
        className="rounded bg-accent-cyan px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}
