import { rating as fmt } from "@/lib/format";

export default function Stars({ value, count, compact = false }: { value: number; count?: number; compact?: boolean }) {
  const full = Math.round(value);
  return (
    <span className="stars" aria-label={`${fmt(value)} de 5`}>
      {compact ? "★" : "★".repeat(full) + "☆".repeat(5 - full)} <b>{fmt(value)}</b>
      {count !== undefined && <span className="muted" style={{ fontWeight: 400 }}> ({count} opiniones)</span>}
    </span>
  );
}
