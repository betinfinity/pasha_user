/** A lottery number with a box around each digit. */
export function Digits({ value }: { value: string }) {
  return (
    <p className="flex gap-2">
      <span className="sr-only">{value}</span>
      {[...value].map((digit, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="grid h-12 w-10 place-items-center rounded bg-brand/20 text-xl font-bold md:h-16 md:w-14 md:text-2xl"
        >
          {digit}
        </span>
      ))}
    </p>
  );
}
