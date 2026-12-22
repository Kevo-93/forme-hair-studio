# FORMÉ Hair Studio

Website für einen fiktiven Unisex-Salon. Portfolio- und Lernprojekt.

## Starten

Voraussetzung: Node.js 20.9 oder neuer.

```bash
npm install
npm run images
npm run dev
```

Danach http://localhost:3000 öffnen. Alle Bausteine zeigt `/designsystem`.

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklung mit automatischem Neuladen |
| `npm run images` | Fotos von Pexels laden und das Vorher-Bild erzeugen |
| `npm run check` | TypeScript, Linter und Build in einem Durchgang |
| `npm run build` und `npm start` | Fertige Version bauen und starten |

## Ordner

| Ordner | Inhalt |
|---|---|
| `src/app/(de)` | Deutsche Seiten. Englisch kommt später nach `src/app/en` |
| `src/components/ui` | Button, Überschrift, Container |
| `src/components/layout` | Header, Menü, Footer, Logo |
| `src/components/motion` | Animationsbausteine |
| `src/features` | Größere, in sich geschlossene Bereiche |
| `src/content` | Texte und Daten, nach Sprache getrennt |
| `src/lib` | Routen, Metadaten, Animationswerte |
| `public/images` | Fotos. Quellen und Fotografen stehen in `src/content/images.json` |
| `src/fonts` | Lokale Schriften samt Lizenz (OFL) |

## Regeln

- **Animation:** Ein Element gehört nur einer Bibliothek. Framer Motion steuert
  Zustände, GSAP alles, was am Scrollen hängt. Werte stehen in `src/lib/motion.ts`.
- **Farbe:** Rot nur für einen Akzent pro Bildschirm. Nie roter Text auf Dunkelgrau,
  der Kontrast reicht nicht.
- **Links:** Immer über `getRoute()`, damit die zweite Sprache später passt.
- **TypeScript:** Bei Version 5 bleiben. Version 7 bringt den Linter zum Absturz.

## Umgebungsvariable

`NEXT_PUBLIC_SITE_URL` setzt die Domain für Vorschaubilder und Suchmaschinen.
Auf Vercel wird sie automatisch ermittelt.
