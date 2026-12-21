import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PageTransition } from "@/components/motion/page-transition";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { getCommon } from "@/content";
import { fontVariables } from "@/fonts";
import type { Locale } from "@/lib/routes";
import { Footer } from "./footer";
import { Header } from "./header";

type SiteShellProps = { locale: Locale; children: ReactNode };

/** Komplettes HTML-Gerüst. Jede Sprache nutzt dasselbe. */
export function SiteShell({ locale, children }: SiteShellProps) {
  const { nav, header } = getCommon(locale);

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <a
          href="#inhalt"
          className="fixed left-4 top-4 z-[60] -translate-y-24 bg-ink px-5 py-3 text-white focus:translate-y-0"
        >
          {header.skipLink}
        </a>
        <MotionProvider>
          <Header locale={locale} nav={nav} text={header} />
          <main id="inhalt" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <PageTransition />
        </MotionProvider>
        <SmoothScroll />
      </body>
    </html>
  );
}
