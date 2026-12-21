/**
 * Lädt alle Fotos aus src/content/images.json nach public/images.
 * Aufruf: npm run images
 * Vorhandene Dateien bleiben unverändert.
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises";

const TARGET = new URL("../public/images/", import.meta.url);
const MANIFEST = new URL("../src/content/images.json", import.meta.url);
const MAX_EDGE = 2560;

const images = Object.values(JSON.parse(await readFile(MANIFEST, "utf8")));
await mkdir(TARGET, { recursive: true });

let failed = 0;

for (const { file, pexelsId, page } of images) {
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

if (failed > 0) process.exitCode = 1;

async function exists(url) {
  try {
    await access(url);
    return true;
  } catch {
    return false;
  }
}
