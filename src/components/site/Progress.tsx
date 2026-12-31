import { useNumber } from '@/hooks/useNumber';

interface ProgressProps {
  label: string;
  /** Writes the label before the numbers. Otherwise only screen readers get it. */
  showLabel?: boolean;
  /** Leaves out the numbers, when they are written elsewhere. */
  hideValue?: boolean;
  value: number;
  max: number;
}

/** Bar with "value / max" under it. */
export function Progress({ label, showLabel, hideValue, value, max }: ProgressProps) {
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
      {!hideValue && (
        <p className="mt-1 text-sm tabular-nums">
          {showLabel && `${label}: `}
          {number(shown)} / {number(max)}
        </p>
      )}
    </div>
  );
}
