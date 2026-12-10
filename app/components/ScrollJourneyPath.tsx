"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Continuous hand-drawn red-ink route spanning <main> from the Hero down
 * through the GSoC Notebook, Projects Scrapbook, Stack Wall, Contact Form,
 * and hooking up to the note card in the Footer.
 */
export default function ScrollJourneyPath() {
  const svgRef = useRef<SVGSVGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const arrowRef = useRef<SVGGElement>(null);
  const [dims, setDims] = useState<{
    w: number;
    h: number;
    d: string;
    monoD: string;
    yStart: number;
    yLogo: number;
    rightX: number;
  }>({
    w: 1440,
    h: 5000,
    d: "",
    monoD: "",
    yStart: 420,
    yLogo: 4600,
    rightX: 1360,
  });

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const main = svg?.closest("main");
    if (!svg || !main) return;

    const buildPath = () => {
      const w = main.clientWidth || window.innerWidth;
      const mainRect = main.getBoundingClientRect();
      const footerEl = main.querySelector<HTMLElement>("footer");
      const h = Math.round(
        footerEl
          ? footerEl.getBoundingClientRect().bottom - mainRect.top
          : mainRect.height || document.documentElement.scrollHeight,
      );

      if (w < 900 || h < 800) {
        setDims({ w, h, d: "", monoD: "", yStart: 0, yLogo: 0, rightX: 0 });
        return;
      }

      const mainTop = mainRect.top + window.scrollY;
      const yOf = (sel: string, fallbackRatio: number) => {
        const el = main.querySelector<HTMLElement>(sel);
        if (!el) return h * fallbackRatio;
        return el.getBoundingClientRect().top + window.scrollY - mainTop;
      };

      const leftX = Math.max(24, w * 0.04);
      const rightX = Math.min(w - 24, w * 0.96);

      const yStart = Math.max(360, yOf("#gsoc-notebook", 0.14) - 40);
      const yScrap = yOf("#projects-scrapbook", 0.36);
      const yStack = yOf("#stack-wall", 0.62);
      const yContact = yOf("#contact-brief", 0.78);
      const footerTop = footerEl
        ? footerEl.getBoundingClientRect().top + window.scrollY - mainTop
        : h - 480;
      const yFoot = footerTop + 120;

      const noteHeading = footerEl?.querySelector<HTMLElement>("h2");
      const noteCard = noteHeading?.parentElement;
      const noteRect = noteCard?.getBoundingClientRect();
      const headRect = noteHeading?.getBoundingClientRect();

      const noteBottom = noteRect
        ? noteRect.bottom + window.scrollY - mainTop
        : yFoot + 210;
      const noteRight = noteRect
        ? noteRect.right - mainRect.left
        : w * 0.9;
      const titleTargetX = headRect
        ? headRect.right - mainRect.left + 14
        : noteRight - 24;
      const titleTargetY = headRect
        ? headRect.top + headRect.height * 0.55 + window.scrollY - mainTop
        : yFoot + 60;

      const dropY = Math.max(yFoot + 100, Math.min(h - 90, noteBottom + 12));
      const underY = Math.min(h - 62, noteBottom + 44);
      const midX = (leftX + noteRight) * 0.5;
      const hookX = Math.min(w - 20, Math.max(noteRight + 22, titleTargetX + 34));

      const handVertical = (x: number, yFrom: number, yTo: number) => {
        const span = yTo - yFrom;
        if (span <= 0) return "";
        const steps = Math.max(1, Math.round(span / 180));
        const seg = span / steps;
        let out = "";
        for (let i = 0; i < steps; i++) {
          const yMid = yFrom + (i + 0.5) * seg;
          const yNext = yFrom + (i + 1) * seg;
          const sway = Math.sin((i + x) * 1.7) * 4.5;
          const endSway = i === steps - 1 ? 0 : Math.cos((i + 1) * 1.3) * 2.5;
          out += ` Q ${(x + sway).toFixed(1)} ${yMid.toFixed(1)}, ${(x + endSway).toFixed(1)} ${yNext.toFixed(1)}`;
        }
        return out;
      };

      const monoD = [
        `M ${rightX.toFixed(1)} ${yStart.toFixed(1)}`,
        handVertical(rightX, yStart, Math.max(yStart + 40, yScrap - 60)),
        `C ${rightX.toFixed(1)} ${(yScrap - 10).toFixed(1)}, ${(w * 0.65).toFixed(1)} ${(yScrap + 10).toFixed(1)}, ${leftX.toFixed(1)} ${(yScrap + 40).toFixed(1)}`,
        handVertical(leftX, yScrap + 40, Math.max(yScrap + 80, yStack - 50)),
        `C ${leftX.toFixed(1)} ${(yStack - 10).toFixed(1)}, ${(w * 0.45).toFixed(1)} ${(yStack + 10).toFixed(1)}, ${rightX.toFixed(1)} ${(yStack + 40).toFixed(1)}`,
        handVertical(rightX, yStack + 40, Math.max(yStack + 80, yContact - 40)),
        `C ${rightX.toFixed(1)} ${(yContact + 10).toFixed(1)}, ${(w * 0.52).toFixed(1)} ${(yContact + 20).toFixed(1)}, ${leftX.toFixed(1)} ${(yContact + 50).toFixed(1)}`,
        handVertical(leftX, yContact + 50, dropY),
      ].join(" ");

      const finaleD = [
        `C ${leftX.toFixed(1)} ${(underY + 2).toFixed(1)}, ${(leftX + 36).toFixed(1)} ${(underY + 4).toFixed(1)}, ${(leftX + (midX - leftX) * 0.45).toFixed(1)} ${(underY - 4).toFixed(1)}`,
        `S ${(midX + 60).toFixed(1)} ${(underY + 8).toFixed(1)}, ${(noteRight - 24).toFixed(1)} ${(underY - 4).toFixed(1)}`,
        `C ${(hookX + 18).toFixed(1)} ${(underY - 10).toFixed(1)}, ${(hookX + 22).toFixed(1)} ${(titleTargetY + 46).toFixed(1)}, ${(titleTargetX + 8).toFixed(1)} ${titleTargetY.toFixed(1)}`,
      ].join(" ");

      const nextD = `${monoD} ${finaleD}`;
      setDims((prev) => {
        if (
          prev.w === w &&
          prev.h === h &&
          prev.d === nextD &&
          prev.yStart === yStart &&
          prev.yLogo === dropY &&
          prev.rightX === rightX
        ) {
          return prev;
        }
        return { w, h, d: nextD, monoD, yStart, yLogo: dropY, rightX };
      });
    };

    const raf = window.requestAnimationFrame(buildPath);
    const ro = new ResizeObserver(buildPath);
    ro.observe(main);
    window.addEventListener("resize", buildPath);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", buildPath);
    };
  }, []);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const route = routeRef.current;
    const arrow = arrowRef.current;
    const main = svg?.closest("main");
    if (!svg || !route || !arrow || !main || !dims.d || !dims.monoD) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();

      motion.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const len = route.getTotalLength();
        if (!len) return;

        const tempPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        tempPath.setAttribute("d", dims.monoD);
        const lenMono = Math.min(len, tempPath.getTotalLength());

        const totalSamples = 480;
        const sampleX = new Float32Array(totalSamples + 1);
        const sampleYAll = new Float32Array(totalSamples + 1);
        const sampleAngle = new Float32Array(totalSamples + 1);

        for (let i = 0; i <= totalSamples; i++) {
          const d = (i / totalSamples) * len;
          const pt = route.getPointAtLength(d);
          sampleX[i] = pt.x;
          sampleYAll[i] = pt.y;
        }

        for (let i = 0; i <= totalSamples; i++) {
          const prev = Math.max(0, i - 1);
          const next = Math.min(totalSamples, i + 1);
          sampleAngle[i] =
            Math.atan2(sampleYAll[next] - sampleYAll[prev], sampleX[next] - sampleX[prev]) *
            (180 / Math.PI);
        }

        const monoSamples = 240;
        const monoSampleY = new Float32Array(monoSamples + 1);
        for (let i = 0; i <= monoSamples; i++) {
          monoSampleY[i] = route.getPointAtLength((i / monoSamples) * lenMono).y;
        }

        const lengthAtY = (targetY: number) => {
          if (targetY <= monoSampleY[0]) return 0;
          if (targetY >= monoSampleY[monoSamples]) return lenMono;
          let lo = 0;
          let hi = monoSamples;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (monoSampleY[mid] < targetY) lo = mid + 1;
            else hi = mid;
          }
          const idx = Math.max(1, lo);
          const y0 = monoSampleY[idx - 1];
          const y1 = monoSampleY[idx];
          const frac = y1 !== y0 ? (targetY - y0) / (y1 - y0) : 0;
          return ((idx - 1 + frac) / monoSamples) * lenMono;
        };

        route.style.strokeDasharray = `${len}`;

        let cachedHalfVh = window.innerHeight * 0.45;
        let cachedMaxFocusY =
          Math.max(1, document.documentElement.scrollHeight - window.innerHeight) + cachedHalfVh;
        let cachedSplitY = Math.min(
          dims.yLogo,
          cachedMaxFocusY - Math.max(140, window.innerHeight * 0.22),
        );
        let cachedLenAtSplit = lengthAtY(cachedSplitY);
        let cachedDenom = Math.max(1, cachedMaxFocusY - 2 - cachedSplitY);

        const refreshScrollMetrics = () => {
          const vh = window.innerHeight;
          cachedHalfVh = vh * 0.45;
          const maxScrollY = Math.max(1, document.documentElement.scrollHeight - vh);
          cachedMaxFocusY = maxScrollY + cachedHalfVh;
          cachedSplitY = Math.min(dims.yLogo, cachedMaxFocusY - Math.max(140, vh * 0.22));
          cachedLenAtSplit = lengthAtY(cachedSplitY);
          cachedDenom = Math.max(1, cachedMaxFocusY - 2 - cachedSplitY);
        };

        const updateAtScroll = () => {
          const focusY = window.scrollY + cachedHalfVh;
          let dist: number;
          if (focusY <= cachedSplitY) {
            dist = lengthAtY(focusY);
          } else {
            const t = Math.min(1, Math.max(0, (focusY - cachedSplitY) / cachedDenom));
            dist = cachedLenAtSplit + t * (len - cachedLenAtSplit);
          }

          route.style.strokeDashoffset = `${Math.max(0, len - dist)}`;

          const exactIdx = Math.min(totalSamples, Math.max(0, (dist / len) * totalSamples));
          const i0 = Math.floor(exactIdx);
          const i1 = Math.min(totalSamples, i0 + 1);
          const f = exactIdx - i0;
          const x = sampleX[i0] + (sampleX[i1] - sampleX[i0]) * f;
          const y = sampleYAll[i0] + (sampleYAll[i1] - sampleYAll[i0]) * f;
          const angle = sampleAngle[i0] + (sampleAngle[i1] - sampleAngle[i0]) * f;

          arrow.setAttribute(
            "transform",
            `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`,
          );
        };

        updateAtScroll();

        ScrollTrigger.create({
          trigger: main,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onRefresh: refreshScrollMetrics,
          onUpdate: updateAtScroll,
        });
      });

      return () => motion.revert();
    }, svg);

    return () => context.revert();
  }, [dims.d, dims.monoD, dims.h, dims.yLogo]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 15,
      }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${dims.w} ${dims.h}`}
        width={dims.w}
        height={dims.h}
        fill="none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: `${dims.h}px`,
          pointerEvents: "none",
          overflow: "visible",
        }}
      >
        {dims.d && (
          <>
            <path
              d={dims.d}
              stroke="rgba(49, 95, 69, 0.22)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              ref={routeRef}
              d={dims.d}
              stroke="rgba(166, 52, 40, 0.85)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <g ref={arrowRef}>
              <path
                d="M-11 -5.5 L0 0 L-11 5.5"
                stroke="#a63428"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>

            <g transform={`translate(${dims.rightX}, ${dims.yStart})`}>
              <text
                x={0}
                y={-24}
                textAnchor="end"
                fill="#a63428"
                transform="rotate(-3, 0, -18)"
                style={{
                  fontFamily: 'var(--font-hand), "Caveat", cursive',
                  fontSize: "24px",
                  fontWeight: 500,
                }}
              >
                hi, i&apos;ll follow you through
              </text>
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
