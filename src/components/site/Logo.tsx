import './Logo.css';

const loop =
  'M24 14C19 6 15 3 10.5 3a11 11 0 0 0 0 22C15 25 19 22 24 14S33 3 37.5 3a11 11 0 0 1 0 22C33 25 29 22 24 14z';

export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="-3 -1 54 30" aria-hidden="true">
        <path d={loop} fill="none" stroke="currentColor" strokeWidth="6" />
        <path
          d={loop}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.6"
          strokeDasharray="2.4 2"
        />
      </svg>
      BetInfinity
    </span>
  );
}
