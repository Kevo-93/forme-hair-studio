import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Choice = {
  value: string;
  label: string;
  detail?: string;
  aside?: ReactNode;
};

type ChoiceListProps = {
  name: string;
  legend: string;
  choices: Choice[];
  value: string | null;
  onChange: (value: string) => void;
};

/**
 * Auswahl als Liste großer Zeilen. Darunter liegen echte Radiobuttons:
 * Pfeiltasten, Screenreader und Formular-Verhalten funktionieren wie gewohnt.
 */
export function ChoiceList({ name, legend, choices, value, onChange }: ChoiceListProps) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <ul className="border-b border-ink/15">
        {choices.map((choice) => {
          const checked = choice.value === value;
          return (
            <li key={choice.value} className="border-t border-ink/15">
              <label
                className={cn(
                  "group relative grid cursor-pointer grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 pl-6 pr-2 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ink",
                  checked ? "bg-mist" : "hover:bg-mist/60",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  value={choice.value}
                  checked={checked}
                  onChange={() => onChange(choice.value)}
                  className="sr-only"
                />
                {/* Der rote Strich zeigt die Auswahl, wie der Akzent im Logo. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-3 left-0 w-1 origin-bottom bg-cut transition-transform duration-300 ease-cut motion-reduce:transition-none",
                    checked ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className="font-display text-xl lg:text-2xl">{choice.label}</span>
                {choice.aside && (
                  <span className="row-span-2 self-center text-right">{choice.aside}</span>
                )}
                {choice.detail && <span className="col-start-1 text-ink/75">{choice.detail}</span>}
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
