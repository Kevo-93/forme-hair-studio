/**
 * Lädt alle Fotos aus src/content/images.json nach public/images
 * und erzeugt danach abgeleitete Bilder (z. B. das Vorher-Bild).
 * Aufruf: npm run images
 * Vorhandene Dateien bleiben unverändert.
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { deriveNaturalBrown } from "./derive-before.mjs";

const TARGET = new URL("../public/images/", import.meta.url);
const MANIFEST = new URL("../src/content/images.json", import.meta.url);
const MAX_EDGE = 2560;

const images = JSON.parse(await readFile(MANIFEST, "utf8"));
await mkdir(TARGET, { recursive: true });

let failed = 0;

for (const { file, pexelsId, page } of Object.values(images)) {
  if (!pexelsId) continue;
  const target = new URL(file, TARGET);

  if (await exists(target)) {
    console.log(`vorhanden  ${file}`);
    continue;
  }

  try {
    const url = `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&fit=max&w=${MAX_EDGE}&h=${MAX_EDGE}`;
    const response = await fetch(url);
    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !type.startsWith("image/")) {
      throw new Error(`Antwort ${response.status} (${type})`);
    }
    await writeFile(target, Buffer.from(await response.arrayBuffer()));
    console.log(`geladen    ${file}`);
  } catch (error) {
    failed += 1;
    console.error(`FEHLER     ${file}: ${error.message}`);
    console.error(`           Bitte von Hand speichern: ${page}`);
  }
}

for (const { file, derivedFrom } of Object.values(images)) {
  if (!derivedFrom) continue;
  const target = new URL(file, TARGET);
  const source = new URL(images[derivedFrom].file, TARGET);

  if (await exists(target)) {
    console.log(`vorhanden  ${file}`);
    continue;
  }

  try {
    await deriveNaturalBrown(fileURLToPath(source), fileURLToPath(target));
    console.log(`erzeugt    ${file}`);
  } catch (error) {
    failed += 1;
    console.error(`FEHLER     ${file}: ${error.message}`);
  }
}

if (failed > 0) process.exitCode = 1;

async function exists(url) {
  try {
    await access(url);
    return true;
  } catch {
    return false;
  }
}
