"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Smooths mouse-wheel scrolling with Lenis. Lenis drives the browser's real
 * scroll position, so sticky elements, scroll listeners, and anchor links keep
 * working. Touch scrolling stays native, and Lenis turns its smoothing off for
 * visitors who prefer reduced motion.
 *
 * The library loads after hydration so it stays out of the critical bundle.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  // The embedded Sanity Studio manages its own scrolling panes.
  const disabled = pathname?.startsWith("/studio") ?? false;

  useEffect(() => {
    if (disabled) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      const lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        // Scrollable panels (cookie preferences, tables) keep native scrolling.
        allowNestedScroll: true,
      });

      // The mobile menu locks the page with body { overflow: hidden }.
      // Pause Lenis while that lock is on so the page behind doesn't move.
      const syncScrollLock = () => {
        if (document.body.style.overflow === "hidden") lenis.stop();
        else lenis.start();
      };
      const observer = new MutationObserver(syncScrollLock);
      observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
      syncScrollLock();

      cleanup = () => {
        observer.disconnect();
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [disabled]);

  return null;
}
