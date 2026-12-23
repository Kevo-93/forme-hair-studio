import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
};

const controlClasses =
  "mt-2 block w-full border-0 border-b bg-transparent px-0 py-3 text-lg outline-none transition-colors duration-300 placeholder:text-ink/40 focus:border-ink focus-visible:outline-none";

/** Gemeinsame Attribute: Fehler und Hinweis werden mit dem Feld verknüpft. */
function controlProps({ id, hint, error }: FieldProps) {
  const describedBy =
    [hint && `${id}-hinweis`, error && `${id}-fehler`]
      .filter(Boolean)
      .join(" ") || undefined;
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cn(
      controlClasses,
      error ? "border-cut" : "border-ink/30 hover:border-ink/60",
    ),
  };
}

/** Beschriftung, Hinweis und Fehlertext rund um ein Eingabefeld. */
function FieldShell({
  id,
  label,
  hint,
  error,
  className,
  children,
}: FieldProps & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4">
        <span>{label}</span>
        {hint && (
          <span id={`${id}-hinweis`} className="text-sm text-ink/60">
            {hint}
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-fehler`} className="mt-2 text-sm text-cut">
          {error}
        </p>
      )}
    </div>
  );
}

/** Einzeiliges Feld im Editorial-Stil: nur eine Linie darunter. */
export function TextField({
  id,
  label,
  hint,
  error,
  className,
  ...input
}: FieldProps & Omit<ComponentProps<"input">, "id" | "className">) {
  const field = { id, label, hint, error, className };
  return (
    <FieldShell {...field}>
      <input {...input} {...controlProps(field)} />
    </FieldShell>
  );
}

/** Mehrzeiliges Feld, gleiche Optik. */
export function TextAreaField({
  id,
  label,
  hint,
  error,
  className,
  ...textarea
}: FieldProps & Omit<ComponentProps<"textarea">, "id" | "className">) {
  const field = { id, label, hint, error, className };
  return (
    <FieldShell {...field}>
      <textarea {...textarea} {...controlProps(field)} />
    </FieldShell>
  );
}
