"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/field";
import type { ContactContent } from "@/content/de/contact";
import { DURATION, EASE } from "@/lib/motion";
import {
  MESSAGE_LIMITS,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "./validation";

const EMPTY: ContactValues = { name: "", email: "", phone: "", message: "" };
const ORDER: ContactField[] = ["name", "email", "phone", "message"];

type Status = "editing" | "invalid" | "checked";

/**
 * Kontaktformular mit Prüfung im Browser. Fehler erscheinen, sobald ein Feld
 * verlassen wird, und beim Absenden. Ohne Server wird nichts verschickt,
 * und genau das sagt das Formular am Ende auch.
 */
export function ContactForm({ text }: { text: ContactContent["form"] }) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [status, setStatus] = useState<Status>("editing");

  const errors: ContactErrors = validateContact(values, text.errors);
  const visibleError = (field: ContactField) =>
    touched[field] || status === "invalid" ? errors[field] : undefined;

  function update(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstInvalid = ORDER.find((field) => errors[field]);

    if (firstInvalid) {
      setStatus("invalid");
      form.current
        ?.querySelector<HTMLElement>(`#kontakt-${firstInvalid}`)
        ?.focus();
      return;
    }
    setStatus("checked");
  }

  function reset() {
    setValues(EMPTY);
    setTouched({});
    setStatus("editing");
  }

  const fieldProps = (field: ContactField) => ({
    id: `kontakt-${field}`,
    name: field,
    value: values[field],
    error: visibleError(field),
    onBlur: () => setTouched((current) => ({ ...current, [field]: true })),
  });

  return (
    <div>
      <h2 className="font-display text-heading">{text.title}</h2>
      <p className="mt-3 text-sm text-ink/70">{text.demoNote}</p>

      <div role="status" aria-live="polite" className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          {status === "checked" ? (
            <motion.div
              key="checked"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.base, ease: EASE }}
              className="border-l-2 border-cut bg-mist p-8"
            >
              <p className="font-display text-2xl">{text.checkedTitle}</p>
              <p className="mt-3 max-w-prose">{text.checkedText}</p>
              <Button variant="text" onClick={reset} className="mt-4">
                {text.reset}
              </Button>
            </motion.div>
          ) : (
            status === "invalid" && (
              <motion.p
                key="invalid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-cut"
              >
                {text.invalidSummary}
              </motion.p>
            )
          )}
        </AnimatePresence>
      </div>

      {status !== "checked" && (
        <form
          ref={form}
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 space-y-8"
        >
          <div className="grid gap-8 sm:grid-cols-2">
            <TextField
              {...fieldProps("name")}
              label={text.fields.name.label}
              autoComplete={text.fields.name.autoComplete}
              required
              onChange={(event) => update("name", event.target.value)}
            />
            <TextField
              {...fieldProps("phone")}
              type="tel"
              label={text.fields.phone.label}
              hint={text.fields.phone.hint}
              autoComplete={text.fields.phone.autoComplete}
              onChange={(event) => update("phone", event.target.value)}
            />
          </div>
          <TextField
            {...fieldProps("email")}
            type="email"
            label={text.fields.email.label}
            autoComplete={text.fields.email.autoComplete}
            required
            onChange={(event) => update("email", event.target.value)}
          />
          <TextAreaField
            {...fieldProps("message")}
            rows={5}
            label={text.fields.message.label}
            hint={text.fields.message.hint}
            required
            maxLength={MESSAGE_LIMITS.max}
            onChange={(event) => update("message", event.target.value)}
          />
          <Button type="submit">{text.submit}</Button>
        </form>
      )}
    </div>
  );
}
