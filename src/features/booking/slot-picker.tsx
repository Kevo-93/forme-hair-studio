import { cn } from "@/lib/cn";
import type { BookingContent } from "@/content/de/booking";

type SlotPickerProps = {
  text: BookingContent["steps"]["slot"];
  days: { iso: string; weekday: string; label: string }[];
  times: string[];
  day: string | null;
  time: string | null;
  clock: string;
  onDay: (iso: string) => void;
  onTime: (time: string) => void;
};

const pill =
  "flex cursor-pointer flex-col items-center justify-center border px-4 py-3 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";

/** Tag als waagerechte Leiste, darunter die freien Uhrzeiten. */
export function SlotPicker({ text, days, times, day, time, clock, onDay, onTime }: SlotPickerProps) {
  return (
    <div className="space-y-10">
      <fieldset>
        <legend className="mb-4 font-display text-xl">{text.dayLegend}</legend>
        <div className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-2 [scrollbar-width:thin] lg:mx-0 lg:flex-wrap lg:px-0">
          {days.map((option) => {
            const checked = option.iso === day;
            return (
              <label
                key={option.iso}
                className={cn(
                  pill,
                  "min-w-20 shrink-0",
                  checked ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink",
                )}
              >
                <input
                  type="radio"
                  name="tag"
                  value={option.iso}
                  checked={checked}
                  onChange={() => onDay(option.iso)}
                  className="sr-only"
                />
                <span className="text-sm">{option.weekday}</span>
                <span className="whitespace-nowrap font-display text-lg">{option.label}</span>
              </label>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-ink/70">{text.closedNote}</p>
      </fieldset>

      {day && (
        <fieldset>
          <legend className="mb-4 font-display text-xl">{text.timeLegend}</legend>
          {times.length === 0 ? (
            <p>{text.noTimes}</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {times.map((option) => {
                const checked = option === time;
                return (
                  <label
                    key={option}
                    className={cn(
                      pill,
                      checked ? "border-cut bg-cut text-white" : "border-ink/20 hover:border-ink",
                    )}
                  >
                    <input
                      type="radio"
                      name="uhrzeit"
                      value={option}
                      checked={checked}
                      onChange={() => onTime(option)}
                      className="sr-only"
                    />
                    <span>
                      {option} <span className="sr-only">{clock}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </fieldset>
      )}
    </div>
  );
}
