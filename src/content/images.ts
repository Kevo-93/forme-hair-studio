import images from "./images.json";

export type ImageKey = keyof typeof images;

/** Pfad zu einem Foto aus images.json, passend für next/image. */
export function getImageSrc(key: ImageKey) {
  return `/images/${images[key].file}`;
}
