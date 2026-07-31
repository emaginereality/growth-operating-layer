import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Owner, StatusLabel } from "../data/seed";
import { useStore } from "../state/store";

// ---------------------------------------------------------------------------
// Status chip — plain-language statuses per PRD §10
// ---------------------------------------------------------------------------

const chipStyles: Record<string, string> = {
  "Needs decision": "bg-caution-50 text-caution-700 border-caution-100",
  Blocked: "bg-danger-50 text-danger-700 border-danger-50",
  "Ready for review": "bg-navy-100 text-navy-700 border-navy-200",
  "Needs confirmation": "bg-caution-50 text-caution-700 border-caution-100",
  "In progress": "bg-navy-50 text-navy-600 border-navy-200",
  "Not started": "bg-navy-50 text-navy-400 border-navy-200",
  Complete: "bg-success-50 text-success-700 border-success-100",
  "On track": "bg-success-50 text-success-700 border-success-100",
  "At risk": "bg-caution-50 text-caution-700 border-caution-100",
  "Active launch": "bg-success-50 text-success-700 border-success-100",
  Growing: "bg-navy-50 text-navy-600 border-navy-200",
  Operating: "bg-success-50 text-success-700 border-success-100",
  Planning: "bg-navy-50 text-navy-600 border-navy-200",
  Current: "bg-success-50 text-success-700 border-success-100",
  Draft: "bg-navy-50 text-navy-400 border-navy-200",
  "Needs review": "bg-caution-50 text-caution-700 border-caution-100",
  "Active conversation": "bg-navy-50 text-navy-600 border-navy-200",
};

export function Chip({ label }: { label: StatusLabel | string }) {
  const cls = chipStyles[label] ?? "bg-navy-50 text-navy-600 border-navy-200";
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}
    >
      {label}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Owner badge
// ---------------------------------------------------------------------------

const ownerColors: Record<Owner, string> = {
  Demetrius: "bg-navy-700 text-white",
  Ron: "bg-navy-500 text-white",
  Karl: "bg-navy-300 text-navy-900",
  Derek: "bg-navy-200 text-navy-900",
  Unassigned: "bg-caution-100 text-caution-700",
};

export function OwnerBadge({ owner, showName = true }: { owner: Owner; showName?: boolean }) {
  const initial = owner === "Unassigned" ? "?" : owner[0];
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${ownerColors[owner]}`}
        title={owner}
      >
        {initial}
      </span>
      {showName && (
        <span className={`text-sm ${owner === "Unassigned" ? "text-caution-700 font-medium" : "text-navy-800"}`}>
          {owner}
        </span>
      )}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Card + section heading
// ---------------------------------------------------------------------------

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-navy-100 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-navy-500">{title}</h2>
        {hint && <p className="mt-0.5 text-xs text-navy-400">{hint}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Source link chip — traceability per PRD §14
// ---------------------------------------------------------------------------

export function SourceLink({ label, route }: { label: string; route: string }) {
  return (
    <Link
      to={route}
      className="inline-flex max-w-full items-center gap-1 truncate rounded-md border border-navy-200 bg-navy-50 px-2 py-0.5 text-xs font-medium text-navy-600 hover:border-navy-400 hover:text-navy-800"
    >
      <span aria-hidden>↗</span>
      <span className="truncate">{label}</span>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Progress meter — always labeled illustrative per PRD §10/§11
// ---------------------------------------------------------------------------

export function Meter({ value, label }: { value: number; label?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-semibold text-navy-900">{value}% ready</span>
        <span className="text-[11px] text-navy-400">{label ?? "illustrative"}</span>
      </div>
      <div
        className="mt-1 h-2 w-full overflow-hidden rounded-full bg-navy-100"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${value >= 70 ? "bg-success-600" : "bg-navy-500"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Modal
// ---------------------------------------------------------------------------

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold text-navy-900">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-md px-2 py-0.5 text-navy-400 hover:bg-navy-50 hover:text-navy-700"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Buttons
// ---------------------------------------------------------------------------

export function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-lg bg-navy-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 text-sm font-medium text-navy-700 hover:border-navy-400 hover:bg-navy-50"
    >
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Owner select
// ---------------------------------------------------------------------------

export function OwnerSelect({
  value,
  onChange,
  ariaLabel,
}: {
  value: Owner;
  onChange: (o: Owner) => void;
  ariaLabel?: string;
}) {
  return (
    <select
      aria-label={ariaLabel ?? "Owner"}
      value={value}
      onChange={(e) => onChange(e.target.value as Owner)}
      className="rounded-lg border border-navy-200 bg-white px-2 py-1 text-sm text-navy-800 hover:border-navy-400"
    >
      {(["Demetrius", "Ron", "Karl", "Derek", "Unassigned"] as Owner[]).map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

// ---------------------------------------------------------------------------
// Toasts
// ---------------------------------------------------------------------------

export function ToastStack() {
  const { state, dispatch } = useStore();
  useEffect(() => {
    if (state.toasts.length === 0) return;
    const t = state.toasts[0];
    const timer = setTimeout(() => dispatch({ type: "toast/clear", id: t.id }), 3200);
    return () => clearTimeout(timer);
  }, [state.toasts, dispatch]);
  return (
    <div className="pointer-events-none fixed bottom-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2">
      {state.toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto rounded-lg bg-navy-900 px-4 py-2 text-sm text-white shadow-lg"
        >
          {t.text}
        </div>
      ))}
    </div>
  );
}
