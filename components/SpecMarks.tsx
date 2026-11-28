import type { ReactNode } from "react";

export function YesNo({
  value,
  yes = "Sí",
  // Un false en el catálogo es «no confirmado», no «no sirve».
  no = "No lo dice",
  compact = false,
}: {
  value: boolean;
  yes?: string;
  no?: string;
  compact?: boolean;
}) {
  const label = <span className={compact ? "sr-only" : undefined}>{value ? yes : no}</span>;
  return value ? (
    <span className="inline-flex items-center gap-1.5 font-medium text-good">
      <CheckMark className={compact ? "h-5 w-5" : "h-4 w-4"} />
      {label}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-muted">
      <DashMark className={compact ? "h-5 w-5" : "h-4 w-4"} />
      {label}
    </span>
  );
}

export function CheckMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="8" cy="8" r="8" className="fill-good" />
      <path d="M4.6 8.2l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrossMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="8" cy="8" r="8" className="fill-bad" />
      <path d="M5.4 5.4l5.2 5.2M10.6 5.4l-5.2 5.2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function QuestionMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="8" cy="8" r="8" className="fill-[#c5ccd6]" />
      <path d="M6.2 6.2a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="11.8" r=".9" fill="#fff" />
    </svg>
  );
}

function DashMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="8" cy="8" r="7.25" fill="none" stroke="#c5ccd6" strokeWidth="1.5" />
      <path d="M5.5 8h5" stroke="#c5ccd6" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Barra de succión relativa al máximo del catálogo. */
export function SuctionBar({ value, max, children }: { value: number; max: number; children: ReactNode }) {
  const pct = max > 0 ? Math.max(6, Math.round((value / max) * 100)) : 0;
  return (
    <div className="min-w-[6.5rem]">
      <span className="font-semibold tabular-nums text-ink">{children}</span>
      <span aria-hidden="true" className="mt-1.5 block h-1.5 rounded-full bg-[#e6eaf0]">
        <span className="block h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
      </span>
    </div>
  );
}
