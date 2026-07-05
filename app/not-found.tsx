import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-4 text-center">
      <h2 className="text-4xl font-bold text-foreground">404</h2>
      <p className="text-neutral-400">Page not found.</p>
      <Link
        href="/"
        className="rounded border border-neutral-700 px-4 py-2 text-sm font-semibold text-foreground hover:border-neutral-500"
      >
        Go home
      </Link>
    </div>
  );
}
