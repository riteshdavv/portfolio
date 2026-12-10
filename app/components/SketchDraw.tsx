"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Animates hand-drawn SVG strokes (strokeDashoffset) on scroll with repeat
 * playback so underlines, arrows, callout circles, and diagrams redraw
 * whenever the viewer scrolls back through a section.
 */
export default function SketchDraw() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const selector = [
          '[class*="handUnderline"] path',
          '[class*="deskTransitionArrow"] path',
          '[class*="sketchArrow"] path',
          '[class*="sketchSquiggle"] path',
          '[class*="deskMarginSketch"] path',
          '[class*="deskMarginSketch"] circle',
          '[class*="handDiagram"] path',
          '[class*="handDiagram"] circle',
          '[class*="handDiagram"] rect',
        ].join(", ");

        const paths = Array.from(document.querySelectorAll<SVGGeometryElement>(selector));

        paths.forEach((el) => {
          const triggerConfig = {
            trigger: el,
            start: "top 92%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          };

          const hasDash = el.getAttribute("stroke-dasharray") || el.closest("[stroke-dasharray]");
          if (hasDash) {
            gsap.fromTo(
              el,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.75,
                ease: "power2.out",
                scrollTrigger: triggerConfig,
              },
            );
            return;
          }

          let len = 0;
          try {
            len = el.getTotalLength();
          } catch {
            return;
          }
          if (!len) return;

          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(el, {
            strokeDashoffset: 0,
            duration: Math.min(1.3, Math.max(0.55, len / 300)),
            ease: "power2.out",
            scrollTrigger: triggerConfig,
          });
        });
      });

      return () => motion.revert();
    });

    return () => context.revert();
  }, []);

  return null;
}
