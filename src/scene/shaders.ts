// All motion runs on the GPU: the CPU only updates a handful of uniforms.
// Positions are in the pixels of the reference image (y grows downwards).
export const vertexShader = /* glsl */ `
  attribute vec2 aPosition;
  attribute vec2 aUv;
  attribute vec2 aCenter;
  attribute vec4 aData; // depth, detaches, seed, delay

  uniform float uTime;
  uniform float uFloat;
  uniform vec3 uPointer;  // x, y, strength
  uniform vec2 uLean;     // smoothed pointer, -1..1
  uniform vec3 uBurst;    // x, y, progress
  uniform vec2 uFocus;    // image point shown at the middle of the canvas
  uniform vec2 uScale;    // image pixels to clip space

  varying vec2 vUv;
  varying vec2 vImage;
  varying float vFade;
  varying float vNear;
  varying float vSeed;

  const vec2 HEART = vec2(560.0, 640.0);

  void main() {
    float depth = aData.x;
    float seed = aData.z;
    float arrive = clamp((uTime - aData.w * 1.1) / 1.6, 0.0, 1.0);
    float eased = 1.0 - pow(1.0 - arrive, 4.0);
    float away = 1.0 - eased;

    float wave = sin(3.14159265 * clamp(uBurst.z, 0.0, 1.0));
    float detach = (1.0 - smoothstep(60.0, 250.0, distance(aCenter, uBurst.xy))) * wave * wave * aData.y * eased;

    vec2 fromPointer = aCenter - uPointer.xy;
    float near = (1.0 - smoothstep(0.0, 210.0, length(fromPointer))) * uPointer.z * eased;

    float angle = away * (seed * 2.2 - 1.1)
      + sin(uTime * 0.35 + seed * 6.2831) * 0.012 * uFloat * eased
      + detach * (seed - 0.5) * 0.5
      + near * (seed - 0.5) * 0.12;

    // A turn about the vertical axis reads as a pane of glass rotating in depth.
    vec2 local = aPosition - aCenter;
    local.x *= cos(away * (seed * 2.8 - 1.4) + detach * (seed - 0.5) * 0.7);
    local *= 1.0 + away * depth * 0.35;
    vec2 p = aCenter + mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * local;

    vec2 outward = normalize(aCenter - HEART + vec2(seed - 0.5, 0.5 - seed) * 60.0);
    p += (outward * (140.0 + 260.0 * seed) + vec2(0.0, (seed - 0.5) * 140.0)) * away;

    p += vec2(sin(uTime * 0.42 + seed * 6.2831), cos(uTime * 0.31 + seed * 9.0)) * (1.5 + 3.5 * abs(depth)) * uFloat * eased;
    p.x += sin(uTime * 0.21) * depth * 9.0 * uFloat * eased;
    p -= uLean * depth * 15.0 * eased;
    p += normalize(fromPointer + 0.001) * near * 13.0;
    p += (outward * (26.0 + 34.0 * seed) - vec2(0.0, 8.0)) * detach;

    vUv = aUv;
    vImage = aPosition;
    vFade = smoothstep(0.0, 0.5, arrive);
    vNear = max(near, detach * 0.7);
    vSeed = seed;
    gl_Position = vec4((p - uFocus) * uScale, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float; // uTime is shared with the vertex shader

  uniform sampler2D uAtlas;
  uniform float uTime;
  uniform float uGlint;
  uniform float uBrightness;

  varying vec2 vUv;
  varying vec2 vImage;
  varying float vFade;
  varying float vNear;
  varying float vSeed;

  void main() {
    vec3 color = texture2D(uAtlas, vUv).rgb;

    // A slow studio light crosses the sculpture. It only brightens existing glass.
    float along = (vImage.x * 0.75 + vImage.y * 0.66) / 1500.0;
    float band = fract(along - uTime * 0.07 + vSeed * 0.05) - 0.5;
    float glint = exp(-band * band / 0.0035);
    float boost = 1.0 + uGlint * (0.7 * glint + 0.6 * vNear);

    // Black adds nothing, so the background stays empty between fragments.
    gl_FragColor = vec4(color * boost * vFade * uBrightness, 1.0);
  }
`;
