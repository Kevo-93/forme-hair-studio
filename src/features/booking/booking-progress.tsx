import { cn } from "@/lib/cn";

type BookingProgressProps = {
  label: string;
  stepOf: string;
  steps: string[];
  current: number;
  onGoTo: (step: number) => void;
};

/**
 * Fortschritt: mobil ein Balken mit "Schritt 2 von 6", ab Desktop alle
 * Schritte als Liste. Erledigte Schritte lassen sich wieder anklicken.
 */
export function BookingProgress({ label, stepOf, steps, current, onGoTo }: BookingProgressProps) {
  const position = stepOf
    .replace("{current}", String(current + 1))
    .replace("{total}", String(steps.length));

  return (
    <nav aria-label={label}>
      <div className="lg:hidden">
        <p className="text-sm">
          {position}: <span className="font-medium">{steps[current]}</span>
        </p>
        <div className="mt-3 h-0.5 bg-ink/15">
          <div
            className="h-full bg-cut transition-[width] duration-500 ease-cut motion-reduce:transition-none"
            style={{ width: `${((current + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <ol className="hidden grid-cols-6 gap-2 lg:grid">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li key={step}>
              <button
                type="button"
                onClick={() => onGoTo(index)}
                disabled={!done}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "block w-full border-t-2 pt-3 text-left text-sm transition-colors duration-300",
                  active && "border-cut text-ink",
                  done && "border-ink text-ink hover:text-cut",
                  !active && !done && "border-ink/15 text-ink/50",
                )}
              >
                <span className="mr-2 font-display">{index + 1}</span>
                {step}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
