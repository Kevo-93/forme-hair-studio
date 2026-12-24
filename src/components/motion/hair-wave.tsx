"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { MEDIA } from "@/lib/motion";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "@/lib/webgl/hair-wave-shader";

type Ellipse = { x: number; y: number; rx: number; ry: number };

export type HairWaveConfig = {
  /** Kopfmitte im Foto, Werte von 0 bis 1. */
  head: { x: number; y: number };
  /** Bereiche, die sich nicht bewegen dürfen. */
  face: Ellipse;
  neck: Ellipse;
  /** Oberkopf mit Scheitel: Dort liegt das Haar fest an. */
  crown: Ellipse;
  /** Gleicher Wert wie object-position des Fotos, 0 bis 1. */
  focus: { x: number; y: number };
};

type HairWaveProps = {
  config: HairWaveConfig;
  /** Das Foto (next/image mit fill). */
  children: ReactNode;
  /** Klassen, die Foto und Leinwand teilen, z. B. die Zoom-Animation. */
  layerClassName?: string;
};

const MAX_PIXEL_RATIO = 1.5;
const FADE_IN_SECONDS = 2.5;

/**
 * Legt eine WebGL-Leinwand exakt über das Foto und lässt das Haar wogen.
 * Fallbacks: Ohne WebGL oder bei "Bewegung reduzieren" bleibt das Foto stehen.
 * Außerhalb des Bildschirms und in Hintergrund-Tabs pausiert die Animation.
 */
export function HairWave({ config, children, layerClassName }: HairWaveProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = wrapper.current;
    const surface = canvas.current;
    if (!root || !surface) return;
    if (!window.matchMedia(MEDIA.motionOk).matches) return;

    const gl = surface.getContext("webgl", { alpha: false, antialias: false });
    const photo = root.querySelector("img");
    if (!gl || !photo) return;

    const program = createProgram(gl);
    if (!program) return;

    let frame = 0;
    let visible = true;
    let ready = false;
    let startedAt = 0;
    let imageSize = { width: 1, height: 1 };

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      rect: uniform("uRect"),
      height: uniform("uHeight"),
      time: uniform("uTime"),
      strength: uniform("uStrength"),
      head: uniform("uHead"),
      face: uniform("uFace"),
      neck: uniform("uNeck"),
      crown: uniform("uCrown"),
      reach: uniform("uReach"),
      amplitude: uniform("uAmplitude"),
    };

    gl.useProgram(program);
    gl.uniform2f(u.head, config.head.x, config.head.y);
    gl.uniform4f(u.face, config.face.x, config.face.y, config.face.rx, config.face.ry);
    gl.uniform4f(u.neck, config.neck.x, config.neck.y, config.neck.rx, config.neck.ry);
    gl.uniform4f(u.crown, config.crown.x, config.crown.y, config.crown.rx, config.crown.ry);

    // Ein Rechteck aus zwei Dreiecken, das die ganze Leinwand füllt.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();

    /** Leinwandgröße und Bildausschnitt wie bei object-fit: cover. */
    function resize() {
      if (!surface || !gl) return;
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const width = Math.round(surface.clientWidth * ratio);
      const height = Math.round(surface.clientHeight * ratio);
      surface.width = width;
      surface.height = height;
      gl.viewport(0, 0, width, height);

      const scale = Math.max(width / imageSize.width, height / imageSize.height);
      const drawWidth = imageSize.width * scale;
      const drawHeight = imageSize.height * scale;
      gl.uniform4f(
        u.rect,
        (width - drawWidth) * config.focus.x,
        (height - drawHeight) * config.focus.y,
        drawWidth,
        drawHeight,
      );
      gl.uniform1f(u.height, height);

      // Hochformat (Handy) zeigt vor allem das Haar seitlich am Gesicht.
      // Dort soll es früher und etwas kräftiger schwingen.
      const portrait = width < height;
      gl.uniform2f(u.reach, portrait ? 0.08 : 0.12, portrait ? 0.4 : 0.55);
      gl.uniform1f(u.amplitude, portrait ? 1.6 : 1);
    }

    function render(now: number) {
      frame = 0;
      if (!gl || !visible || document.hidden) return;
      if (!startedAt) startedAt = now;
      const seconds = (now - startedAt) / 1000;

      // Startet als Standbild und kommt langsam in Bewegung.
      const strength = Math.min(1, seconds / FADE_IN_SECONDS);
      gl.uniform1f(u.time, seconds);
      gl.uniform1f(u.strength, strength * strength * (3 - 2 * strength));
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frame = requestAnimationFrame(render);
    }

    function play() {
      if (ready && visible && !document.hidden && !frame) {
        frame = requestAnimationFrame(render);
      }
    }

    // Dieselbe Datei, die das Foto schon geladen hat (kommt aus dem Cache).
    const source = new Image();
    source.decoding = "async";
    source.onload = () => {
      if (!gl || !surface) return;
      imageSize = { width: source.naturalWidth, height: source.naturalHeight };
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      resize();
      ready = true;
      surface.dataset.ready = "";
      play();
    };

    const loadTexture = () => {
      source.src = photo.currentSrc || photo.src;
    };
    if (photo.complete && photo.naturalWidth) loadTexture();
    else photo.addEventListener("load", loadTexture, { once: true });

    const resizeObserver = new ResizeObserver(() => ready && resize());
    resizeObserver.observe(surface);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    visibility.observe(root);
    document.addEventListener("visibilitychange", play);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", play);
      photo.removeEventListener("load", loadTexture);
      source.onload = null;
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [config]);

  return (
    <div ref={wrapper} className="absolute inset-0">
      {children}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-ready:opacity-100",
          layerClassName,
        )}
      />
    </div>
  );
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!program || !vertex || !fragment) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("HairWave:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function compile(gl: WebGLRenderingContext, type: number, code: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, code);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("HairWave:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}
