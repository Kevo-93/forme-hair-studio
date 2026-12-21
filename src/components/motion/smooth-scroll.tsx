"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/lib/motion";
import "lenis/dist/lenis.css";

/**
 * Weiches Scrollen. Lenis und GSAP teilen sich einen Takt, damit
 * Scroll-Animationen nie einen Frame hinterherhinken.
 * Bei "Bewegung reduzieren" bleibt das normale Scrollen des Browsers.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(MEDIA.motionOk, () => {
      const lenis = new Lenis({ autoRaf: false, anchors: true });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
  });

  // Neue Seite: laufende Scrollbewegung abbrechen, Positionen neu messen.
  useEffect(() => {
    lenisRef.current?.stop();
    lenisRef.current?.start();
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
