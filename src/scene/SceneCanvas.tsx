"use client";

import { useEffect, useRef } from "react";
import { createRandom } from "@/lib/random";
import { fitScale, layout } from "./layout";
import { createRenderer } from "./renderer";
import { ASSEMBLY_SECONDS, type SceneSettings, type SceneStats } from "./settings";
import { canStartShatter, isShattering, shatterProgress } from "./shatter";

const BURST_SECONDS = 3.2;

type Props = {
  atlasUrl: string;
  /** The atlas holds the light theme material. */
  light: boolean;
  settings: SceneSettings;
  dpr: number;
  frameloop: "always" | "demand" | "never";
  /** No continuous motion: show the assembled sculpture. */
  still: boolean;
  replayKey: number;
  /** Increments to fragment the figure (the keyboard route); clicks on the canvas do it too. */
  shatterKey: number;
  startAssembled: boolean;
  onStats: (stats: SceneStats) => void;
  onFail: () => void;
};

export default function SceneCanvas(props: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(props);
  /** Draws again, or restarts the loop, after anything changes. */
  const wake = useRef(() => {});
  const replay = useRef(() => {});
  const shatterNow = useRef(() => {});

  useEffect(() => {
    latest.current = props;
    wake.current();
  });

  useEffect(() => replay.current(), [props.replayKey]);

  useEffect(() => {
    if (props.shatterKey > 0) shatterNow.current();
  }, [props.shatterKey]);

  useEffect(() => {
    const element = canvas.current!;
    const gl = element.getContext("webgl", { alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!gl) {
      latest.current.onFail();
      return;
    }

    let renderer: ReturnType<typeof createRenderer> = null;
    let request = 0;
    let previous = 0;
    let clock = latest.current.startAssembled ? ASSEMBLY_SECONDS : 0;
    let nextBurst = ASSEMBLY_SECONDS + 1.5;
    const random = createRandom(5);
    const burst = { x: 0, y: 0, start: -100 };
    const shatter = { x: 0, y: 0, start: -1e9 };
    const pointer = { x: 0, y: 0, inside: false };
    const smooth = { x: 0, y: 0, leanX: 0, leanY: 0, strength: 0 };
    const meter = { since: 0, frames: 0, last: 0 };
    const candidates = layout.fragments.filter((fragment) => fragment[7]);

    const render = (now: number) => {
      request = 0;
      const { settings, dpr, frameloop, still, onStats } = latest.current;
      if (!renderer || frameloop === "never") return;

      const width = Math.round(element.clientWidth * dpr);
      const height = Math.round(element.clientHeight * dpr);
      if (element.width !== width || element.height !== height) {
        element.width = width;
        element.height = height;
      }

      // Clamp the step so returning from a paused tab never jumps.
      const step = previous ? Math.min((now - previous) / 1000, 1 / 20) : 0;
      previous = now;
      clock = still ? Math.max(clock, ASSEMBLY_SECONDS) : clock + step;

      // Pointer position in the pixels of the reference image.
      const [left, top, frameWidth, frameHeight] = layout.frame as [number, number, number, number];
      const scale = fitScale(layout.frame, element.clientWidth, element.clientHeight);
      const active = !still && pointer.inside ? settings.pointer : 0;
      const follow = 1 - Math.exp(-step * 6);
      if (pointer.inside) {
        const x = left + frameWidth / 2 + (pointer.x - element.clientWidth / 2) / scale;
        const y = top + frameHeight / 2 + (pointer.y - element.clientHeight / 2) / scale;
        smooth.x += (x - smooth.x) * follow;
        smooth.y += (y - smooth.y) * follow;
      }
      const ease = 1 - Math.exp(-step * 3);
      smooth.strength += (active - smooth.strength) * ease;
      smooth.leanX += ((active && (pointer.x / element.clientWidth) * 2 - 1) - smooth.leanX) * ease;
      smooth.leanY += ((active && (pointer.y / element.clientHeight) * 2 - 1) - smooth.leanY) * ease;

      const wall = performance.now(); // the same timebase as the click that starts it
      const shattering = !still && isShattering(wall, shatter.start);
      const shatterState = shattering ? "active" : "idle";
      if (element.dataset.shatter !== shatterState) element.dataset.shatter = shatterState;

      if (!still && !shattering && settings.detachEvery > 0 && clock > nextBurst) {
        const pick = candidates[Math.floor(random() * candidates.length)]!;
        Object.assign(burst, { x: pick[0]! + pick[2]! / 2, y: pick[1]! + pick[3]! / 2, start: clock });
        nextBurst = clock + Math.max(settings.detachEvery, BURST_SECONDS);
      }

      renderer.draw({
        time: clock,
        float: still ? 0 : settings.float,
        pointer: [smooth.x, smooth.y, still ? 0 : smooth.strength],
        tilt: still ? [0, 0] : [smooth.leanX * settings.tilt, smooth.leanY * settings.tilt],
        lean: still ? [0, 0] : [smooth.leanX * settings.parallax, smooth.leanY * settings.parallax],
        burst: [burst.x, burst.y, still ? 1 : Math.min(1, (clock - burst.start) / BURST_SECONDS)],
        shatter: [shatter.x, shatter.y, shattering ? shatterProgress(wall, shatter.start) : 0],
        glint: still ? 0 : settings.glint,
        brightness: settings.brightness,
      });

      if (now - meter.last > 500) Object.assign(meter, { since: now, frames: 0 });
      meter.last = now;
      meter.frames += 1;
      if (now - meter.since >= 500) {
        onStats({
          fps: ((meter.frames - 1) * 1000) / (now - meter.since),
          calls: 1,
          triangles: renderer.triangles,
          fragments: layout.fragments.length,
          dpr,
        });
        Object.assign(meter, { since: now, frames: 1 });
      }

      if (frameloop === "always") request = requestAnimationFrame(render);
      else previous = 0;
    };

    // The texture follows the theme. The clock keeps running, so nothing replays.
    const image = new Image();
    let wanted = "";
    const load = () => {
      const { atlasUrl, light } = latest.current;
      wanted = atlasUrl;
      renderer?.dispose();
      renderer = null;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      image.onload = () => {
        renderer = createRenderer(gl, layout, image, light);
        if (renderer) wake.current();
        else latest.current.onFail();
      };
      image.onerror = () => latest.current.onFail();
      image.src = atlasUrl;
    };

    wake.current = () => {
      if (wanted !== latest.current.atlasUrl) load();
      if (latest.current.frameloop === "never") {
        cancelAnimationFrame(request);
        request = 0;
        previous = 0;
      } else if (!request) {
        request = requestAnimationFrame(render);
      }
    };
    replay.current = () => {
      clock = 0;
      nextBurst = ASSEMBLY_SECONDS + 1.5;
      burst.start = -100;
      shatter.start = -1e9;
      wake.current();
    };

    /** Image-space point under a pointer position (canvas pixels). */
    const toImage = (x: number, y: number): [number, number] => {
      const [left, top, frameWidth, frameHeight] = layout.frame as [number, number, number, number];
      const scale = fitScale(layout.frame, element.clientWidth, element.clientHeight);
      return [
        left + frameWidth / 2 + (x - element.clientWidth / 2) / scale,
        top + frameHeight / 2 + (y - element.clientHeight / 2) / scale,
      ];
    };
    // Ignored while paused, still assembling, or already running: repeated clicks cannot interrupt it.
    const fragment = (at?: [number, number]) => {
      const { still, frameloop } = latest.current;
      const now = performance.now();
      if (!renderer || !canStartShatter({ still, frameloop, assembled: clock >= ASSEMBLY_SECONDS, now, start: shatter.start })) return;
      const [left, top, frameWidth, frameHeight] = layout.frame as [number, number, number, number];
      const [x, y] = at ?? [left + frameWidth / 2, top + frameHeight * 0.4];
      Object.assign(shatter, { x, y, start: now });
      wake.current();
    };
    shatterNow.current = () => fragment();
    const click = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      fragment(toImage(event.clientX - rect.left, event.clientY - rect.top));
    };
    element.addEventListener("click", click);

    load();

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
    };
    const leave = () => {
      pointer.inside = false;
    };
    const lost = () => latest.current.onFail();
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    element.addEventListener("webglcontextlost", lost);
    const resize = new ResizeObserver(() => wake.current());
    resize.observe(element);

    return () => {
      wake.current = () => {};
      cancelAnimationFrame(request);
      image.onload = image.onerror = null;
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("click", click);
      shatterNow.current = () => {};
      renderer?.dispose();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="block h-full w-full cursor-pointer" />;
}
