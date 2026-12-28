import { useNumber } from '@/hooks/useNumber';

/** Bar with "value / max" under it. */
export function Progress({ label, value, max }: { label: string; value: number; max: number }) {
  const number = useNumber();
  const shown = Math.min(value, max);
  return (
    <div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={shown}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-2 overflow-hidden rounded-full bg-line"
      >
        <div className="h-full bg-brand" style={{ width: `${max ? (shown / max) * 100 : 0}%` }} />
      </div>
      <p className="mt-1 text-xs tabular-nums">
        {number(shown)} / {number(max)}
      </p>
    </div>
  );
}
