"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Smooth, inertial wheel scrolling (Lenis), kept in sync with GSAP ScrollTrigger.
 * - Off for visitors who prefer reduced motion.
 * - Touch devices keep native scrolling (Lenis only smooths the mouse wheel/trackpad by default).
 * - Same-page anchor links (#brief, #team, the skip link) glide to their target, below the sticky header
 *   (via `scroll-padding-top` on <html>).
 * Add `data-lenis-prevent` to any element that should keep native wheel scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // The page follows the wheel closely: each step settles in about a quarter of a second, so scrolling stays
      // smooth without feeling sluggish. (A fixed `duration` here makes every wheel tick glide for that long.)
      lerp: 0.2,
      // Anchor links glide a little longer, since they can travel the whole page. They use the page's
      // scroll-padding-top, like native anchor jumps.
      anchors: { duration: 0.8, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) },
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
