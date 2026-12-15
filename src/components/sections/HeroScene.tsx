"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { introStorageKey } from "@/lib/intro";

const FragmentedIdentity = dynamic(() => import("@/scene/FragmentedIdentity"), { ssr: false });

const query = "(prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

/**
 * The approved sculpture, loaded after the text. Until it draws, and for reduced
 * motion, CSS shows the still image in the same box, so nothing ever shifts.
 */
export function HeroScene({ labels }: { labels: { pause: string; play: string; shatter: string } }) {
  // `null` on the server and during hydration: nothing heavy is requested yet.
  const motion = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(query).matches,
    () => null,
  );
  const [seen] = useState(
    () => typeof document !== "undefined" && document.documentElement.dataset.intro === "seen",
  );

  useEffect(() => {
    try {
      sessionStorage.setItem(introStorageKey, "1");
    } catch {
      // Private mode: the entrance simply plays again.
    }
  }, []);

  return (
    <div className="hero-scene">
      <div className="hero-poster" aria-hidden="true" />
      {motion && (
        <FragmentedIdentity
          labels={labels}
          atlasUrl="/fragmented-identity/atlas.webp"
          posterUrl="/fragmented-identity/poster.webp"
          lightAtlasUrl="/fragmented-identity/atlas-light.webp"
          lightPosterUrl="/fragmented-identity/poster-light.webp"
          startAssembled={seen}
        />
      )}
    </div>
  );
}
