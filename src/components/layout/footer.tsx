import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { getCommon } from "@/content";
import { getRoute, LEGAL_NAV, MAIN_NAV, type Locale } from "@/lib/routes";
import { Logo } from "./logo";

const linkClasses =
  "inline-block py-1.5 decoration-1 underline-offset-4 hover:underline";

export function Footer({ locale }: { locale: Locale }) {
  const { nav, footer } = getCommon(locale);

  return (
    <footer className="bg-ink text-white">
      <Container className="pb-8 pt-section">
        <div className="grid-editorial gap-y-12">
          <address className="col-span-4 not-italic lg:col-span-5">
            <h2 className="font-display text-heading">{footer.contactTitle}</h2>
            <p className="mt-5">
              {footer.address.map((row) => (
                <span key={row} className="block">
                  {row}
                </span>
              ))}
            </p>
            <ul className="mt-4">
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
              <li>
                <a
                  href={footer.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClasses}
                >
                  {footer.instagram}
                </a>
              </li>
            </ul>
          </address>

          <div className="col-span-4">
            <h2 className="font-display text-heading">{footer.hoursTitle}</h2>
            <dl className="mt-5 max-w-sm space-y-2">
              {footer.hours.map(({ days, time }) => (
                <div key={days} className="flex justify-between gap-6">
                  <dt>{days}</dt>
                  <dd className="text-right">{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav
            aria-label={footer.navLabel}
            className="col-span-4 lg:col-span-2 lg:col-start-11"
          >
            <ul className="max-lg:columns-2 lg:mt-1">
              {[...MAIN_NAV, "styleFinder" as const, "booking" as const].map(
                (key) => (
                  <li key={key}>
                    <Link href={getRoute(locale, key)} className={linkClasses}>
                      {nav[key]}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>

        <Reveal className="mt-section">
          <Logo className="w-full" />
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 text-sm md:flex-row md:items-end md:justify-between">
          <p className="max-w-md">{footer.demoNote}</p>
          <nav aria-label={footer.legalLabel}>
            <ul className="flex flex-wrap gap-x-6">
              {LEGAL_NAV.map((key) => (
                <li key={key}>
                  <Link href={getRoute(locale, key)} className={linkClasses}>
                    {nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="md:py-1.5">
            © {new Date().getFullYear()} FORMÉ Hair Studio
          </p>
        </div>
      </Container>
    </footer>
  );
}
