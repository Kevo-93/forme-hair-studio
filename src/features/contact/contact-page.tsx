import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getCommon, getContact } from "@/content";
import { getRoute, type Locale } from "@/lib/routes";
import { ContactForm } from "./contact-form";

const linkClasses =
  "underline decoration-1 underline-offset-4 hover:decoration-cut";

export function ContactPage({ locale }: { locale: Locale }) {
  const text = getContact(locale);
  const { footer } = getCommon(locale);

  return (
    <>
      <Container className="grid-editorial gap-y-8 pb-16 pt-40 lg:pb-20 lg:pt-48">
        <TextReveal className="col-span-4 lg:col-span-7">
          <Heading as="h1" size="hero">
            {text.title}
          </Heading>
        </TextReveal>
        <p className="col-span-4 text-lead lg:col-span-5 lg:col-start-8 lg:self-end">
          {text.lead}
        </p>
      </Container>

      <Container className="grid-editorial gap-y-16 pb-section">
        <div className="col-span-4 space-y-12 lg:col-span-5">
          <address className="not-italic">
            <h2 className="font-display text-heading">{text.infoTitle}</h2>
            <p className="mt-4 text-lead">
              {footer.address.map((row) => (
                <span key={row} className="block">
                  {row}
                </span>
              ))}
            </p>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={footer.phoneHref} className={linkClasses}>
                  {footer.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${footer.email}`} className={linkClasses}>
                  {footer.email}
                </a>
              </li>
            </ul>
          </address>

          <div>
            <h2 className="font-display text-heading">{text.hoursTitle}</h2>
            <dl className="mt-4 max-w-sm space-y-2">
              {footer.hours.map(({ days, time }) => (
                <div
                  key={days}
                  className="flex justify-between gap-6 border-b border-ink/15 pb-2"
                >
                  <dt>{days}</dt>
                  <dd className="text-right">{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="font-display text-heading">{text.socialTitle}</h2>
            <a
              href={footer.instagramHref}
              target="_blank"
              rel="noreferrer"
              className={`mt-4 inline-block ${linkClasses}`}
            >
              {footer.instagram}
            </a>
          </div>

          <MapPlaceholder label={text.mapLabel} note={text.mapNote} />

          <p>
            {text.bookingHint}{" "}
            <ButtonLink href={getRoute(locale, "booking")} variant="text">
              {text.bookingLink}
            </ButtonLink>
          </p>
        </div>

        <div className="col-span-4 lg:col-span-6 lg:col-start-7">
          <ContactForm text={text.form} />
        </div>
      </Container>
    </>
  );
}

/** Gezeichneter Stadtplan-Ausschnitt statt einer echten Karte (kein Tracking). */
function MapPlaceholder({ label, note }: { label: string; note: string }) {
  return (
    <figure>
      <div
        role="img"
        aria-label={label}
        className="relative aspect-4/3 overflow-hidden bg-mist"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full"
          fill="none"
          stroke="currentColor"
        >
          <g className="text-white" strokeWidth={14}>
            <path d="M-20 210 L420 120" />
            <path d="M120 -20 L180 320" />
            <path d="M300 -20 L260 320" />
          </g>
          <g className="text-white" strokeWidth={6}>
            <path d="M-20 70 L420 40" />
            <path d="M-20 280 L420 250" />
            <path d="M40 -20 L70 320" />
          </g>
          <path
            d="M205 140 L216 112 H224 L211 140 Z"
            className="fill-cut"
            stroke="none"
          />
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-ink/70">{note}</figcaption>
    </figure>
  );
}
