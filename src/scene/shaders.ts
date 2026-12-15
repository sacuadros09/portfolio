import { SHATTER_SECONDS } from "./shatter";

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
  uniform vec2 uTilt;     // smoothed pointer, -1..1, scaled by the tilt setting
  uniform vec3 uBurst;    // x, y, progress
  uniform vec3 uShatter;  // click x, y, progress 0..1 of the glass tornado (0 = idle)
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
    float near = (1.0 - smoothstep(0.0, 240.0, length(fromPointer))) * uPointer.z * eased;

    // Click: the glass tornado. Times below are seconds of a ${SHATTER_SECONDS.toFixed(1)} s sequence, staggered
    // a little by the distance from the click:
    //   0.0-0.7  a brief expansion from the click
    //   0.5-3.5  the shards orbit the figure's vertical axis (the vortex), decelerating to exactly one turn
    //   1.7-3.9  they are drawn back to their place; the vortex, the vertical lift and each pane's
    //            own turning all ease out by about 3.8 s, so the end is a calm settle, not a turn
    // Everything is 0 when idle, so the resting sculpture is untouched.
    float on = step(0.0001, uShatter.z);
    float tl = uShatter.z * ${SHATTER_SECONDS.toFixed(2)} - clamp(distance(aCenter, uShatter.xy) / 900.0, 0.0, 1.3) * 0.25;
    float expand = smoothstep(0.0, 0.7, tl) * (1.0 - smoothstep(0.7, 1.7, tl));
    float vortex = smoothstep(0.35, 1.3, tl) * (1.0 - smoothstep(2.5, 3.9, tl));
    float tighten = smoothstep(1.8, 3.4, tl);
    float attract = smoothstep(1.7, 3.9, tl);
    float turn = clamp((tl - 0.5) / 3.0, 0.0, 1.0);
    // One full turn in total, so the orbit ends on the resting pose; only the middle varies per shard.
    float ease3 = 1.0 - pow(1.0 - turn, 3.0);
    float spin = 6.2832 * ease3 + sin(3.14159265 * turn) * (seed - 0.5) * 0.9;
    // Strength of the glow and of each pane's own turning: it builds, then eases off early.
    float shatter = smoothstep(0.2, 1.0, tl) * (1.0 - smoothstep(2.4, 3.8, tl)) * eased * on;

    // Vertical response. "high" is +1 for a click near the top of the figure, -1 near the bottom;
    // the same for each fragment. Fragments on the side of the click lift (or sink) with it.
    float high = clamp((uFocus.y - uShatter.y) / 500.0, -1.0, 1.0);
    float level = clamp((uFocus.y - aCenter.y) / 500.0, -1.0, 1.0);
    float sameSide = clamp(high * level, 0.0, 1.0);
    float nearHeight = 1.0 - smoothstep(0.0, 700.0, abs(aCenter.y - uShatter.y));
    float vertical = smoothstep(0.25, 1.1, tl) * (1.0 - smoothstep(2.3, 3.8, tl)) * on;

    // Orbit about the vertical axis through the figure: rx is the distance from it, z0 the depth.
    float z0 = depth * 110.0;
    float rx = aCenter.x - uFocus.x + 0.0001;
    float r0 = length(vec2(rx, z0));
    float theta0 = atan(z0, rx);
    float radius = mix(r0, max(r0, 95.0 + 85.0 * seed) * (1.0 - 0.3 * tighten), vortex);
    radius *= 1.0 + vortex * 0.3 * clamp((uFocus.y - aCenter.y) / 600.0, -0.5, 0.6);
    float theta = theta0 + spin + (aCenter.y - uFocus.y) / 700.0 * 1.2 * vortex;
    float orbitZ = radius * sin(theta);
    float rise = (sign(level) * -40.0 * sameSide + sin(theta + seed * 6.2831) * (6.0 + 14.0 * max(sameSide, nearHeight * 0.5))) * vertical;
    vec2 orbit = vec2(uFocus.x + radius * cos(theta) - aCenter.x, sin(theta + seed * 6.2831) * 12.0 * vortex + rise);
    float follow = (1.0 - attract) * eased * on;

    float angle = away * (seed * 2.2 - 1.1)
      + sin(uTime * 0.35 + seed * 6.2831) * 0.012 * uFloat * eased
      + detach * (seed - 0.5) * 0.5
      + near * (seed - 0.5) * 0.3
      + shatter * (seed - 0.5) * 1.1;

    // A turn about the vertical axis reads as a pane of glass rotating in depth.
    vec2 local = aPosition - aCenter;
    local.x *= cos(away * (seed * 2.8 - 1.4) + detach * (seed - 0.5) * 0.7 + near * (seed - 0.5) * 0.9 + shatter * (seed * 2.2 - 1.1) * 0.8);
    local *= (1.0 + away * depth * 0.35) * (1.0 + near * 0.05 + shatter * depth * 0.1);
    vec2 p = aCenter + mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * local;

    vec2 outward = normalize(aCenter - HEART + vec2(seed - 0.5, 0.5 - seed) * 60.0);
    p += (outward * (140.0 + 260.0 * seed) + vec2(0.0, (seed - 0.5) * 140.0)) * away;

    p += vec2(sin(uTime * 0.42 + seed * 6.2831), cos(uTime * 0.31 + seed * 9.0)) * (1.5 + 3.5 * abs(depth)) * uFloat * eased;
    p.x += sin(uTime * 0.21) * depth * 9.0 * uFloat * eased;
    p -= uLean * depth * 15.0 * eased;
    p += normalize(fromPointer + 0.001) * near * 22.0;
    p += (outward * (26.0 + 34.0 * seed) - vec2(0.0, 8.0)) * detach;
    p += orbit * follow;
    p += normalize(aCenter - uShatter.xy + 0.001) * (20.0 + 45.0 * seed) * expand * (1.0 - attract) * eased * on;

    // Pseudo-rotation: every shard has a depth, so the layers turn together about the
    // vertical axis (and a little about the horizontal one), with a touch of perspective.
    // Zero tilt leaves the position untouched, so the resting sculpture is unchanged.
    float yaw = uTilt.x * 0.17;
    float pitch = -uTilt.y * 0.08;
    vec2 rel = p - uFocus;
    float z = (z0 + (orbitZ - z0) * follow + shatter * (seed - 0.5) * 50.0) * eased;
    float zYaw = z * cos(yaw) - rel.x * sin(yaw);
    float x1 = rel.x * cos(yaw) + z * sin(yaw);
    float y1 = rel.y * cos(pitch) - zYaw * sin(pitch);
    float z1 = rel.y * sin(pitch) + zYaw * cos(pitch);
    p = uFocus + vec2(x1, y1) / (1.0 - z1 / 1600.0);

    vUv = aUv;
    vImage = aPosition;
    vFade = smoothstep(0.0, 0.5, arrive);
    vNear = max(max(near, detach * 0.7), shatter * 0.8);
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
  uniform float uLight; // 1 on the light theme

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

    // Light theme: premultiplied crystal. A glint turns it towards white.
    if (uLight > 0.5) {
      vec4 glass = texture2D(uAtlas, vUv);
      vec3 lit = mix(glass.rgb, vec3(glass.a), min(uGlint * (0.7 * glint + 0.45 * vNear), 0.8));
      gl_FragColor = vec4(lit, glass.a) * vFade;
      return;
    }

    float boost = 1.0 + uGlint * (0.7 * glint + 0.6 * vNear);

    // Black adds nothing, so the background stays empty between fragments.
    gl_FragColor = vec4(color * boost * vFade * uBrightness, 1.0);
  }
`;
