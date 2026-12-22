/**
 * Erzeugt das "Vorher"-Bild für den Vorher-Nachher-Regler:
 * Rosa und rote Haartöne werden zu Naturbraun umgefärbt.
 * Das Gesicht (Lippen, Lidschatten) bleibt ausgespart.
 * Es ist eine Demo, kein echtes Vorher-Foto.
 */
import sharp from "sharp";

// Gesicht als Ellipse, relativ zur Bildgröße.
const FACE = { x: 0.508, y: 0.64, rx: 0.11, ry: 0.155 };
// Schultern und Dekolleté.
const BODY = { x: 0.5, y: 1.04, rx: 0.2, ry: 0.27 };
const BROWN_HUE = 22;

export async function deriveNaturalBrown(source, target) {
  const { data, info } = await sharp(source)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 3;
      const [h, s, v] = rgbToHsv(data[i], data[i + 1], data[i + 2]);

      // Echtes Rosa darf blass sein, Orangetöne nur kräftig (sonst trifft es Haut).
      const minSaturation = h >= 320 || h <= 5 ? 0.12 : 0.3;
      const pinkness =
        hueWeight(h) *
        smoothstep(minSaturation, minSaturation + 0.2, s) *
        smoothstep(0.08, 0.2, v);
      const keep = Math.max(
        ellipseWeight(FACE, x / width, y / height),
        ellipseWeight(BODY, x / width, y / height),
      );
      const weight = pinkness * (1 - keep);
      if (weight <= 0) continue;

      const [r, g, b] = hsvToRgb(BROWN_HUE, 0.38 + s * 0.25, v * 0.46);
      data[i] = mix(data[i], r, weight);
      data[i + 1] = mix(data[i + 1], g, weight);
      data[i + 2] = mix(data[i + 2], b, weight);
    }
  }

  await sharp(data, { raw: { width, height, channels: 3 } })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(target);
}

/** 1 für Rosa bis Rot, weicher Übergang zu Orange und Violett. */
function hueWeight(h) {
  if (h >= 330 || h <= 8) return 1;
  if (h > 8 && h < 14) return 1 - (h - 8) / 6;
  if (h > 300 && h < 330) return (h - 300) / 30;
  return 0;
}

/** 1 innerhalb der Ellipse, weicher Rand nach außen. */
function ellipseWeight(area, x, y) {
  const d = ((x - area.x) / area.rx) ** 2 + ((y - area.y) / area.ry) ** 2;
  return 1 - smoothstep(0.75, 1.15, d);
}

function smoothstep(edge0, edge1, value) {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function mix(from, to, weight) {
  return Math.round(from + (to - from) * weight);
}

function rgbToHsv(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta > 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h = (h * 60 + 360) % 360;
  }
  return [h, max === 0 ? 0 : delta / max, max / 255];
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x]
      : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
