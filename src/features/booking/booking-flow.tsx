"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/field";
import type { BookingContent } from "@/content/de/booking";
import type { Audience, Service, ServiceCategory, Stylist } from "@/content/types";
import { cn } from "@/lib/cn";
import { formatDay, formatPrice } from "@/lib/format";
import { DURATION, EASE } from "@/lib/motion";
import type { Locale } from "@/lib/routes";
import { firstFreeStylist, freeTimes, upcomingDays } from "./availability";
import { BookingProgress } from "./booking-progress";
import {
  ANY_STYLIST,
  bookingReducer,
  INITIAL_STATE,
  isStepComplete,
  STEPS,
  validateBookingContact,
  type ContactDetails,
} from "./booking-state";
import { ChoiceList } from "./choice-list";
import { SlotPicker } from "./slot-picker";

type BookingFlowProps = {
  locale: Locale;
  text: BookingContent;
  services: Service[];
  stylists: Pick<Stylist, "id" | "name" | "role" | "categories">[];
};

const AUDIENCES: Audience[] = ["women", "men"];

/** Schritte gleiten in Leserichtung herein, beim Zurückgehen umgekehrt. */
const slide: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: 40 * direction }),
  center: { opacity: 1, x: 0 },
  leave: (direction: number) => ({ opacity: 0, x: -40 * direction }),
};
const CONTACT_FIELDS: (keyof ContactDetails)[] = ["name", "email", "phone"];

export function BookingFlow({ locale, text, services, stylists }: BookingFlowProps) {
  const [state, dispatch] = useReducer(bookingReducer, INITIAL_STATE);
  const [showErrors, setShowErrors] = useState(false);
  const [direction, setDirection] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusPending = useRef(false);

  const stepKey = STEPS[state.step];
  const service = services.find((s) => s.id === state.serviceId) ?? null;

  // Wer darf die gewählte Leistung machen?
  const qualified = useMemo(
    () => (service ? stylists.filter((s) => canDo(s.categories, service.category)) : []),
    [service, stylists],
  );
  const candidateIds =
    state.stylistId === ANY_STYLIST ? qualified.map((s) => s.id) : state.stylistId ? [state.stylistId] : [];

  const days = useMemo(() => (stepKey === "slot" || state.day ? upcomingDays() : []), [stepKey, state.day]);
  const selectedDay = days.find((d) => d.iso === state.day) ?? null;
  const times = selectedDay && service ? freeTimes(selectedDay, service.durationMinutes, candidateIds) : [];

  // Bei "egal wer" steht die Person erst mit der Uhrzeit fest.
  const assignedStylist =
    state.stylistId === ANY_STYLIST && state.day && state.time
      ? stylists.find((s) => s.id === firstFreeStylist(candidateIds, state.day!, state.time!))
      : stylists.find((s) => s.id === state.stylistId);

  // Verlinkung: /termin?leistung=balayage springt direkt zum Stylisten.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("leistung");
    const linked = services.find((s) => s.id === id);
    if (linked) dispatch({ type: "prefill", audience: linked.audience[0], serviceId: linked.id });
  }, [services]);

  /**
   * Nach jedem Schrittwechsel bekommt die neue Überschrift den Fokus
   * (für Tastatur und Screenreader). Erst wenn sie eingeblendet ist,
   * vorher steht noch der alte Schritt da.
   */
  function focusHeading() {
    if (!focusPending.current) return;
    focusPending.current = false;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  // Der Abschluss erscheint ohne Animation: dort direkt fokussieren.
  useEffect(() => {
    if (state.done) focusHeading();
  }, [state.done]);

  function go(type: "next" | "back") {
    if (type === "next" && stepKey === "contact" && !isStepComplete(state, state.step)) {
      setShowErrors(true);
      const errors = validateBookingContact(state.contact);
      const first = CONTACT_FIELDS.find((field) => errors[field]);
      document.getElementById(`buchung-${first}`)?.focus();
      return;
    }
    setDirection(type === "next" ? 1 : -1);
    focusPending.current = true;
    dispatch({ type });
  }

  const contactErrors = validateBookingContact(state.contact);
  const stepTitles = STEPS.map((key) => text.steps[key].label);

  if (state.done) {
    return (
      <div role="status" className="border-l-2 border-cut bg-mist p-8 lg:p-12">
        <h2 ref={heading} tabIndex={-1} className="font-display text-heading outline-none">
          {text.done.title}
        </h2>
        <p className="mt-4 max-w-prose">{text.done.text}</p>
        {renderSummary({ className: "mt-8" })}
        <Button
          variant="text"
          className="mt-6"
          onClick={() => {
            setShowErrors(false);
            focusPending.current = true;
            dispatch({ type: "restart" });
          }}
        >
          {text.done.again}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid-editorial gap-y-10">
      <div className="col-span-4 lg:col-span-12">
        <BookingProgress
          label={text.progressLabel}
          stepOf={text.stepOf}
          steps={stepTitles}
          current={state.step}
          onGoTo={(step) => {
            setDirection(-1);
            focusPending.current = true;
            dispatch({ type: "goTo", step });
          }}
        />
      </div>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (stepKey === "review") {
            focusPending.current = true;
            dispatch({ type: "confirm" });
          }
          else go("next");
        }}
        className="col-span-4 lg:col-span-7"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={stepKey}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="leave"
            transition={{ duration: DURATION.fast, ease: EASE }}
            // Nur nach dem Einblenden, nicht nach dem Ausblenden des alten Schritts.
            onAnimationComplete={(name) => name === "center" && focusHeading()}
          >
            <h2
              ref={heading}
              tabIndex={-1}
              className="mb-8 scroll-mt-32 font-display text-heading outline-none"
            >
              {text.steps[stepKey].title}
            </h2>
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4">
          {state.step > 0 ? (
            <Button variant="text" onClick={() => go("back")}>
              {text.navigation.back}
            </Button>
          ) : (
            <span />
          )}
          <Button
            type="submit"
            disabled={stepKey !== "contact" && !isStepComplete(state, state.step)}
          >
            {stepKey === "review" ? text.steps.review.confirm : text.navigation.next}
          </Button>
        </div>
      </form>

      <aside className="col-span-4 hidden lg:col-span-4 lg:col-start-9 lg:block">
        <div className="sticky top-28 bg-mist p-8">
          <h2 className="font-display text-2xl">{text.summary.title}</h2>
          {renderSummary({ className: "mt-6", compact: true })}
        </div>
      </aside>
    </div>
  );

  function renderStep() {
    switch (stepKey) {
      case "audience":
        return (
          <ChoiceList
            name="zielgruppe"
            legend={text.steps.audience.title}
            value={state.audience}
            onChange={(value) => dispatch({ type: "chooseAudience", audience: value as Audience })}
            choices={AUDIENCES.map((audience) => ({
              value: audience,
              label: text.audiences[audience].label,
              detail: text.audiences[audience].text,
            }))}
          />
        );
      case "service":
        return (
          <ChoiceList
            name="leistung"
            legend={text.steps.service.title}
            value={state.serviceId}
            onChange={(serviceId) => dispatch({ type: "chooseService", serviceId })}
            choices={services
              .filter((s) => state.audience && s.audience.includes(state.audience))
              .map((s) => ({
                value: s.id,
                label: s.name,
                detail: s.summary,
                aside: renderPrice(s),
              }))}
          />
        );
      case "stylist":
        return (
          <ChoiceList
            name="stylist"
            legend={text.steps.stylist.title}
            value={state.stylistId}
            onChange={(stylistId) => dispatch({ type: "chooseStylist", stylistId })}
            choices={[
              { value: ANY_STYLIST, label: text.steps.stylist.anyone, detail: text.steps.stylist.anyoneText },
              ...qualified.map((s) => ({ value: s.id, label: s.name, detail: s.role })),
            ]}
          />
        );
      case "slot":
        return (
          <SlotPicker
            text={text.steps.slot}
            clock={text.summary.clock}
            days={days.map((d) => {
              const [weekday, ...rest] = formatDay(locale, d.date).split(", ");
              return { iso: d.iso, weekday, label: rest.join(", ") };
            })}
            times={times}
            day={state.day}
            time={state.time}
            onDay={(day) => dispatch({ type: "chooseDay", day })}
            onTime={(time) => dispatch({ type: "chooseTime", time })}
          />
        );
      case "contact": {
        const fields = text.steps.contact.fields;
        const error = (field: keyof ContactDetails) => {
          const key = contactErrors[field];
          return showErrors && key ? text.steps.contact.errors[key] : undefined;
        };
        const edit = (field: keyof ContactDetails) => (value: string) =>
          dispatch({ type: "editContact", field, value });
        return (
          <div className="space-y-8">
            <TextField
              id="buchung-name"
              label={fields.name.label}
              autoComplete={fields.name.autoComplete}
              value={state.contact.name}
              error={error("name")}
              required
              onChange={(e) => edit("name")(e.target.value)}
            />
            <div className="grid gap-8 sm:grid-cols-2">
              <TextField
                id="buchung-email"
                type="email"
                label={fields.email.label}
                autoComplete={fields.email.autoComplete}
                value={state.contact.email}
                error={error("email")}
                required
                onChange={(e) => edit("email")(e.target.value)}
              />
              <TextField
                id="buchung-phone"
                type="tel"
                label={fields.phone.label}
                autoComplete={fields.phone.autoComplete}
                value={state.contact.phone}
                error={error("phone")}
                required
                onChange={(e) => edit("phone")(e.target.value)}
              />
            </div>
            <TextAreaField
              id="buchung-note"
              label={fields.note.label}
              hint={fields.note.hint}
              rows={3}
              maxLength={500}
              value={state.contact.note}
              onChange={(e) => edit("note")(e.target.value)}
            />
          </div>
        );
      }
      case "review":
        return renderSummary({ editable: true });
    }
  }

  /** Zusammenfassung: Seitenleiste, Übersicht und Abschluss nutzen dieselbe. */
  function renderSummary({
    className,
    compact = false,
    editable = false,
  }: {
    className?: string;
    compact?: boolean;
    editable?: boolean;
  }) {
    const labels = text.summary;
    const rows = [
      { step: 0, label: labels.audience, value: state.audience && text.audiences[state.audience].label },
      { step: 1, label: labels.service, value: service?.name },
      {
        step: 2,
        label: labels.stylist,
        value:
          assignedStylist?.name ??
          (state.stylistId === ANY_STYLIST ? text.steps.stylist.anyone : undefined),
      },
      {
        step: 3,
        label: labels.date,
        value:
          selectedDay &&
          state.time &&
          `${formatDay(locale, selectedDay.date, "long")}, ${state.time} ${labels.clock}`,
      },
      ...(compact
        ? []
        : [
            {
              step: 4,
              label: labels.contact,
              value: [state.contact.name, state.contact.email, state.contact.phone]
                .filter(Boolean)
                .join(", "),
            },
            ...(state.contact.note
              ? [{ step: 4, label: labels.note, value: state.contact.note }]
              : []),
          ]),
    ].filter((row) => row.value);

    if (rows.length === 0) return <p className={cn("text-ink/70", className)}>{labels.empty}</p>;

    return (
      <div className={className}>
        <dl className="divide-y divide-ink/15 border-y border-ink/15">
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-[7rem_1fr_auto] gap-4 py-3">
              <dt className="text-sm text-ink/70">{row.label}</dt>
              <dd className="break-words">{row.value}</dd>
              {editable && (
                <button
                  type="button"
                  onClick={() => {
                    setDirection(-1);
                    focusPending.current = true;
                    dispatch({ type: "goTo", step: row.step });
                  }}
                  className="text-sm underline underline-offset-4 hover:text-cut"
                >
                  {text.steps.review.edit}
                  <span className="sr-only">: {row.label}</span>
                </button>
              )}
            </div>
          ))}
        </dl>
        {service && (
          <p className="mt-4 flex justify-between gap-4">
            <span>
              {labels.price} {labels.priceFrom} {formatPrice(locale, service.priceFrom)}
            </span>
            <span className="text-ink/70">
              {service.durationMinutes} {labels.minutes}
            </span>
          </p>
        )}
      </div>
    );
  }

  function renderPrice(item: Service) {
    return (
      <>
        <span className="block whitespace-nowrap">
          {text.summary.priceFrom} {formatPrice(locale, item.priceFrom)}
        </span>
        <span className="block text-sm text-ink/70">
          {item.durationMinutes} {text.summary.minutes}
        </span>
      </>
    );
  }
}

/** Damen- und Herrenschnitte sowie Farbe und Styling je nach Bereich. */
function canDo(categories: ServiceCategory[], category: ServiceCategory) {
  return categories.includes(category);
}
