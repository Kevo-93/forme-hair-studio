/**
 * Gemeinsame Animationswerte. GSAP und Framer Motion lesen beide von hier,
 * damit sich alles gleich anfühlt.
 *
 * Regel: Ein Element gehört immer nur EINER Bibliothek.
 * - Framer Motion: Zustände (Menü, Filter, Formularschritte, Buttons)
 * - GSAP:          alles, was am Scrollen hängt
 */
export const EASE = [0.165, 0.84, 0.44, 1] as const; // Framer Motion
export const GSAP_EASE = "power3.out"; // dieselbe Kurve in GSAP

export const DURATION = {
  fast: 0.3,
  base: 0.6,
  slow: 1.1,
} as const;

export const MEDIA = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;
