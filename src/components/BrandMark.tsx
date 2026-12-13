import { cn } from "@/lib/utils";

/** The ship-on-waves mark; public/favicon.svg carries the same artwork. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-primary to-primary-glow text-primary-foreground shadow-glow",
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="size-full">
        <path d="M14 34h36l-5 10H19z" fill="currentColor" />
        <path d="M22 26h20v6H22zM28 19h8v5h-8z" fill="currentColor" opacity=".9" />
        <path
          d="M10 50c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3 4 3 4 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".85"
        />
      </svg>
    </span>
  );
}
