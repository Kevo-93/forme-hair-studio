/**
 * Shader für die Haarwellen im Hero.
 * Der Vertex-Shader spannt ein Rechteck über die Leinwand,
 * der Fragment-Shader verschiebt jeden Bildpunkt leicht, aber nur im Haar.
 */

export const VERTEX_SHADER = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER = `
precision mediump float;

uniform sampler2D uImage;
uniform vec4 uRect;      // Bildfläche auf der Leinwand: x, y, Breite, Höhe (Pixel)
uniform float uHeight;   // Leinwandhöhe in Pixeln
uniform float uTime;     // Sekunden
uniform float uStrength; // 0 = Standbild, 1 = volle Bewegung
uniform vec2 uHead;      // Kopfmitte im Bild (0 bis 1)
uniform vec4 uFace;      // Gesicht als Ellipse: Mitte x, y, Radius x, y
uniform vec4 uNeck;      // Hals und Schultern als Ellipse
uniform vec4 uCrown;     // Oberkopf mit Scheitel als Ellipse
uniform vec2 uReach;     // Ab welchem Kopfabstand das Haar schwingt (Start, voll)
uniform float uAmplitude; // Stärke der Wellen

float ellipse(vec2 uv, vec4 e) {
  vec2 d = (uv - e.xy) / e.zw;
  return dot(d, d);
}

void main() {
  // Bildschirmpunkt in Bildkoordinaten umrechnen (wie object-fit: cover).
  vec2 pixel = vec2(gl_FragCoord.x, uHeight - gl_FragCoord.y);
  vec2 uv = (pixel - uRect.xy) / uRect.zw;

  // Je weiter vom Kopf entfernt, desto freier schwingt das Haar.
  vec2 fromHead = uv - uHead;
  float distance = length(fromHead * vec2(1.5, 1.0));
  float reach = smoothstep(uReach.x, uReach.y, distance);

  // Gesicht, Hals und Scheitel bleiben ruhig, mit weichem Übergang.
  float still = max(
    max(
      1.0 - smoothstep(0.7, 1.25, ellipse(uv, uFace)),
      1.0 - smoothstep(0.7, 1.25, ellipse(uv, uNeck))
    ),
    1.0 - smoothstep(0.6, 1.4, ellipse(uv, uCrown))
  );
  float weight = reach * (1.0 - still) * uStrength;

  // Wellen laufen den Strähnen entlang nach außen und wiegen quer dazu.
  vec2 along = normalize(fromHead + 0.0001);
  vec2 across = vec2(-along.y, along.x);
  float phase = distance * 14.0 - uTime * 1.6;
  float wave = sin(phase) + 0.45 * sin(phase * 2.3 + uTime * 0.7);
  float sway = sin(uTime * 0.5 + uv.y * 3.0) * 0.6;

  vec2 offset = across * (wave * 0.0045 + sway * 0.004) * weight * uAmplitude;
  gl_FragColor = texture2D(uImage, clamp(uv + offset, 0.0, 1.0));
}
`;
