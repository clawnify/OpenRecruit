// The shared vocabulary, on the platform app design system. Chips are facts;
// badges are signals: the two are deliberately different shapes so a glance
// tells you which you're reading.

import { useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** A card's title row: sentence case (heading-2), its count riding beside it. */
export function CardTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="card-title">{children}</h2>
      {right ? <span className="data shrink-0 text-[0.8125rem] text-muted">{right}</span> : null}
    </div>
  );
}

/** A card is anatomy, not a padded box: stacked zones split by hairlines. Its edge is an inset ring. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-md bg-surface shadow-edge ${className}`}>{children}</div>;
}

export function Zone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border-b border-border p-5 last:border-b-0 ${className}`}>{children}</div>;
}

/** Enumerable fact: file type, column type, page number. Quiet gray, 4px corners. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-5 items-center gap-1 rounded-xs bg-sunken px-2 text-[0.8125rem] leading-5 text-muted">
      {children}
    </span>
  );
}

type Tone = "success" | "warning" | "danger" | "info" | "neutral";

const TONES: Record<Tone, string> = {
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning",
  danger: "bg-danger-tint text-danger",
  info: "bg-info-tint text-info",
  neutral: "bg-sunken text-muted",
};

/** Status that wants attention: a tint fill with same-hue text, no border. */
export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex h-5 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[0.8125rem] font-medium leading-5 ${TONES[tone]}`}>
      {children}
    </span>
  );
}

/**
 * The visible twin of an icon-only control's aria-label. Drawn in a portal at
 * the trigger, so a row's tooltip is never clipped by a scrolling column, and
 * shown on keyboard focus as well as hover (the native title is neither).
 */
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const show = () => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) setAt({ x: rect.left + rect.width / 2, y: rect.top });
  };
  const hide = () => setAt(null);
  return (
    <span ref={ref} className="inline-flex" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      {at
        ? createPortal(
            <span
              role="tooltip"
              className="pointer-events-none fixed z-[60] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-sm bg-surface px-2 py-1 text-xs text-foreground shadow-float"
              style={{ left: at.x, top: at.y - 6 }}
            >
              {label}
            </span>,
            document.body,
          )
        : null}
    </span>
  );
}

export function Button({
  children,
  onClick,
  variant = "secondary",
  disabled,
  type = "button",
  title,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  disabled?: boolean;
  type?: "button" | "submit";
  /** For an icon-only button: its accessible name, shown as a tooltip. */
  title?: string;
  className?: string;
}) {
  // 28px, 8px corners, never a pill. shrink-0 + whitespace-nowrap: a label
  // must never wrap; in a fixed-height toolbar a wrapped label overflows.
  const base =
    "inline-flex h-7 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    // Ink, exactly one per screen.
    primary: "bg-primary px-2 text-on-primary has-[>svg:first-child]:pl-1.5 shadow-solid hover:bg-primary-hover",
    // White with a raised shadow ring, not a border.
    secondary: "bg-surface px-2 text-foreground has-[>svg:first-child]:pl-1.5 shadow-raised hover:bg-sunken",
    ghost: "px-2 text-muted hover:bg-sunken hover:text-foreground",
    danger: "bg-danger-tint px-2 text-danger hover:bg-danger-solid hover:text-on-accent",
  };
  const button = (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={title}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
  return title ? <Tooltip label={title}>{button}</Tooltip> : button;
}

/** The link that looks like a secondary button (an external page, a file picker). */
export const buttonLinkClass =
  "inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-sm bg-surface px-2 text-sm font-medium text-foreground shadow-raised has-[>svg:first-child]:pl-1.5 transition-colors hover:bg-sunken";

// Fields: 32px, white with an inset ring, 8px corners; focus thickens the
// ring to ink and adds a soft halo, so nothing shifts by a pixel.
const field =
  "w-full rounded-sm bg-surface text-[0.9375rem] text-foreground shadow-edge transition-shadow placeholder:text-faint focus:shadow-[inset_0_0_0_1px_var(--ring),0_0_0_3px_var(--ring-halo)] focus:outline-none disabled:opacity-50";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`h-8 px-3 ${field} ${props.className ?? ""}`} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`px-3 py-2 ${field} ${props.className ?? ""}`} />;
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="section-label mb-1.5 block">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

/**
 * Never inside a card's frame of its own: an empty bordered box reads as a
 * component that failed to load. One line, and the way forward.
 */
export function Empty({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="px-4 py-10 text-center">
      <p className="text-[0.9375rem] font-medium">{title}</p>
      {hint ? <p className="mx-auto mt-1 max-w-md text-sm text-muted">{hint}</p> : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}

/** Loading is the shape of the answer: bars where the rows will be. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`skeleton block rounded-full ${className}`} />;
}

/** Table rows while a list loads: one bar per column, at the real row height. */
export function SkeletonRows({ columns, rows = 6 }: { columns: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, row) => (
        <tr key={row} className="border-b border-rule">
          {Array.from({ length: columns }, (_, col) => (
            <td key={col} className="h-8 px-3 first:pl-6 last:pr-6">
              <Skeleton className={`h-2.5 ${col === 0 ? "w-40" : "w-16"} ${col > 0 && col === columns - 1 ? "ml-auto" : ""}`} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/** A page's own skeleton while its record loads. */
export function PageSkeleton() {
  return (
    <div className="space-y-3 p-6" aria-busy="true">
      <Skeleton className="h-3 w-48" />
      <Skeleton className="h-3 w-80" />
      <Skeleton className="h-3 w-64" />
    </div>
  );
}

export function Toolbar({ title, subtitle, children }: { title: ReactNode; subtitle?: ReactNode; children?: ReactNode }) {
  return (
    // h-10 matches the sidebar brand row so the two bottom borders form one
    // unbroken line. Never height this from padding: it drifts the moment a
    // page has no subtitle.
    <div className="sticky top-0 z-10 flex h-10 items-center justify-between gap-4 border-b border-border bg-background px-4">
      <div className="flex min-w-0 items-baseline gap-2">
        <h1 className="truncate text-sm font-semibold">{title}</h1>
        {subtitle ? <p className="truncate text-xs text-muted">{subtitle}</p> : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  );
}

/**
 * A record's sections: the toolbar's second row. Active tab underlined in
 * ink, a count chip beside its label, the page's actions at the right.
 */
export function Tabs<T extends string>({
  value,
  options,
  onChange,
  children,
}: {
  value: T;
  options: { value: T; label: string; count?: number }[];
  onChange: (value: T) => void;
  children?: ReactNode;
}) {
  return (
    <div className="flex h-12 items-stretch gap-4 border-b border-border px-4">
      <div role="tablist" className="flex min-w-0 items-stretch gap-5 overflow-x-auto">
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(option.value)}
              className={`relative inline-flex shrink-0 items-center gap-1.5 text-sm font-medium transition-colors ${
                active ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {option.label}
              {option.count !== undefined ? (
                <span className="data inline-flex h-5 items-center rounded-xs bg-sunken px-1.5 text-xs text-muted">{option.count}</span>
              ) : null}
              {active ? <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground" /> : null}
            </button>
          );
        })}
      </div>
      {children ? <div className="ml-auto flex shrink-0 items-center gap-2">{children}</div> : null}
    </div>
  );
}

/**
 * Modal: the overlay is the scroll container. Hard-centring a dialog taller
 * than the viewport clips its first field AND its footer with no way to reach
 * either, and a form grows the moment somebody adds a field.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40" onClick={onClose}>
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={`w-full min-w-0 ${wide ? "max-w-2xl" : "max-w-md"} rounded-lg bg-surface shadow-float`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-5 pt-5">
            <h2 className="text-[0.9375rem] font-semibold">{title}</h2>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}


/**
 * A select that sets a field's value takes the input's shape. A select that
 * changes what the page shows (`view`) is the raised button shape, hugging
 * its value.
 */
export function Select({ view, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { view?: boolean }) {
  const shape = view
    ? "h-7 rounded-sm bg-surface pl-2.5 pr-1.5 text-sm font-medium text-foreground shadow-raised transition-colors hover:bg-sunken focus:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ring),0_0_0_3px_var(--ring-halo)]"
    : `h-8 px-2.5 ${field}`;
  return <select {...props} className={`${shape} ${props.className ?? ""}`} />;
}

/**
 * View switcher. The active segment is raised white on a sunken track, never
 * an ink fill, which would read as the call to action.
 */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="inline-flex h-7 items-center rounded-sm bg-sunken p-0.5" role="tablist">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={`inline-flex h-6 items-center rounded-[0.375rem] px-2.5 text-sm font-medium transition-colors ${
            value === option.value ? "bg-surface text-foreground shadow-raised" : "text-muted hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * The ten category families, picked by hashing the value so the same tag is
 * the same colour everywhere. Tint fill, text role text: data, not chrome.
 */
const CATEGORY_COLORS = Array.from({ length: 10 }, (_, i) => `bg-cat-${i}-tint text-cat-${i}-text`);

export function pillColor(value: string): string {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  return CATEGORY_COLORS[Math.abs(hash) % CATEGORY_COLORS.length];
}

/** A data pill: a tag, a source, a category. A fact, not a status. */
export function Pill({ children }: { children: string }) {
  return (
    <span className={`inline-flex h-5 items-center rounded-xs px-2 text-[0.8125rem] leading-5 ${pillColor(children)}`}>
      {children}
    </span>
  );
}

/** Initials, so a list of people reads as people without loading a photo. */
export function Avatar({ name, size = 24 }: { name: string; size?: number }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-xs font-semibold ${pillColor(name || "?")}`}
      style={{ width: size, height: size }}
    >
      {initials || "?"}
    </span>
  );
}

/** A KPI: micro label above, the number, a fixed-height meta line so toggling never shifts layout. */
export function Stat({ label, value, meta }: { label: string; value: ReactNode; meta?: ReactNode }) {
  return (
    <div>
      <p className="stat-label">{label}</p>
      <p className="stat mt-2">{value}</p>
      <p className="mt-1 h-4 text-xs text-muted">{meta ?? ""}</p>
    </div>
  );
}
