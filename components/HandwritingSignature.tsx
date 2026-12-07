"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  buildTextVectorLayout,
  loadHeadingFont,
  type TextVectorLayout,
} from "@/lib/handwriting-engine";

interface HandwritingSignatureProps {
  text: string;
  className?: string;
  fontUrl?: string;
  letterSpacingEm?: number;
  showUnderline?: boolean;
  /** Approximate duration in seconds for the whole phrase (scales gracefully with text length) */
  durationSeconds?: number;
}

interface Point2D {
  x: number;
  y: number;
}

interface GlyphSegment {
  glyphIndex: number;
  bbox: { x: number; y: number; width: number; height: number };
  isVertical: boolean;
  strokePoints: Point2D[];
  writeStart: number;
  writeEnd: number;
  glideEnd: number;
}

function buildGlyphStrokePoints(
  outerEl: SVGPathElement,
  innerEls: SVGPathElement[],
  fontSize: number
): {
  bbox: { x: number; y: number; width: number; height: number };
  isVertical: boolean;
  strokePoints: Point2D[];
} {
  const b = outerEl.getBBox();
  const bbox = { x: b.x, y: b.y, width: b.width, height: b.height };

  if (bbox.width < fontSize * 0.26 && bbox.height > 0) {
    const midX = bbox.x + bbox.width * 0.5;
    return {
      bbox,
      isVertical: true,
      strokePoints: [
        { x: midX, y: bbox.y + Math.min(6, bbox.height * 0.1) },
        { x: midX, y: bbox.y + bbox.height * 0.5 },
        { x: midX, y: bbox.y + bbox.height - Math.min(6, bbox.height * 0.1) },
      ],
    };
  }

  const samples: Point2D[] = [];
  const samplePath = (el: SVGPathElement, count: number) => {
    const len = el.getTotalLength();
    if (len <= 0) return;
    for (let i = 0; i <= count; i++) {
      const p = el.getPointAtLength((i / count) * len);
      samples.push({ x: p.x, y: p.y });
    }
  };

  samplePath(outerEl, 72);
  for (const inner of innerEls) {
    samplePath(inner, 32);
  }

  const bins = 14;
  const binSums = new Array<number>(bins + 1).fill(0);
  const binCounts = new Array<number>(bins + 1).fill(0);
  const safeW = Math.max(1, bbox.width);

  for (const p of samples) {
    const ratio = Math.min(1, Math.max(0, (p.x - bbox.x) / safeW));
    const idx = Math.round(ratio * bins);
    binSums[idx] += p.y;
    binCounts[idx] += 1;
  }

  const fallbackY = bbox.y + bbox.height * 0.5;
  const rawY = binSums.map((sum, idx) =>
    binCounts[idx] > 0 ? sum / binCounts[idx] : NaN
  );

  // Fill any empty bin from nearest populated neighbor
  for (let i = 0; i <= bins; i++) {
    if (!Number.isNaN(rawY[i])) continue;
    let found = fallbackY;
    for (let d = 1; d <= bins; d++) {
      if (i - d >= 0 && !Number.isNaN(rawY[i - d])) {
        found = rawY[i - d];
        break;
      }
      if (i + d <= bins && !Number.isNaN(rawY[i + d])) {
        found = rawY[i + d];
        break;
      }
    }
    rawY[i] = found;
  }

  // Smooth once so pen motion is fluid with zero jitter
  const smoothedY = rawY.map((val, i) => {
    const prev = rawY[Math.max(0, i - 1)];
    const next = rawY[Math.min(bins, i + 1)];
    return prev * 0.25 + val * 0.5 + next * 0.25;
  });

  const strokePoints: Point2D[] = [];
  for (let i = 0; i <= bins; i++) {
    strokePoints.push({
      x: bbox.x + (i / bins) * bbox.width,
      y: smoothedY[i],
    });
  }

  return { bbox, isVertical: false, strokePoints };
}

function sampleStroke(points: Point2D[], t: number): Point2D {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  const clamped = Math.min(1, Math.max(0, t));
  const scaled = clamped * (points.length - 1);
  const idx = Math.min(points.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const a = points[idx];
  const b = points[idx + 1];
  return {
    x: a.x + (b.x - a.x) * frac,
    y: a.y + (b.y - a.y) * frac,
  };
}

export default function HandwritingSignature({
  text,
  className = "",
  fontUrl = "/fonts/space-grotesk-700.woff",
  letterSpacingEm = 0.035,
  showUnderline = true,
  durationSeconds,
}: HandwritingSignatureProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const penRef = useRef<HTMLDivElement>(null);
  const contourRefs = useRef<Map<string, SVGPathElement>>(new Map());
  const fillRefs = useRef<Map<string, SVGPathElement>>(new Map());
  const clipRectRefs = useRef<Map<string, SVGRectElement>>(new Map());

  const [layout, setLayout] = useState<TextVectorLayout | null>(null);
  const [fontError, setFontError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [finished, setFinished] = useState(false);

  // Track prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Load Space Grotesk via OpenType.js and compute glyph outlines whenever text/font changes
  useEffect(() => {
    let cancelled = false;
    contourRefs.current.clear();
    fillRefs.current.clear();
    clipRectRefs.current.clear();

    loadHeadingFont(fontUrl)
      .then((font) => {
        if (cancelled) return;
        const computed = buildTextVectorLayout(font, text, {
          fontSize: 100,
          letterSpacingEm,
          padding: 6,
        });
        setFontError(false);
        setFinished(false);
        setLayout(computed);
      })
      .catch(() => {
        if (!cancelled) setFontError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [text, fontUrl, letterSpacingEm]);

  // Run 60fps SVG path-following animation via requestAnimationFrame (zero React re-renders)
  useEffect(() => {
    if (!layout || layout.glyphs.length === 0) return;

    if (reducedMotion) {
      for (const glyph of layout.glyphs) {
        const fillEl = fillRefs.current.get(glyph.id);
        if (fillEl) fillEl.style.fillOpacity = "1";
        const clipRect = clipRectRefs.current.get(glyph.id);
        if (clipRect) {
          clipRect.setAttribute("width", `${glyph.width + 20}`);
          clipRect.setAttribute("height", `${layout.fontSize + 100}`);
        }
      }
      if (penRef.current) {
        penRef.current.style.opacity = "0";
      }
      return;
    }

    const rawSegments: {
      glyphIndex: number;
      bbox: { x: number; y: number; width: number; height: number };
      isVertical: boolean;
      strokePoints: Point2D[];
      weight: number;
    }[] = [];

    layout.glyphs.forEach((glyph, glyphIndex) => {
      const outerPathEl = contourRefs.current.get(`${glyph.id}-0`);
      if (!outerPathEl) return;
      const length = outerPathEl.getTotalLength();
      if (length <= 0) return;

      const innerEls: SVGPathElement[] = [];
      for (let cIdx = 1; cIdx < glyph.contours.length; cIdx++) {
        const innerEl = contourRefs.current.get(`${glyph.id}-${cIdx}`);
        if (innerEl && innerEl.getTotalLength() > 0) {
          innerEls.push(innerEl);
        }
      }

      const { bbox, isVertical, strokePoints } = buildGlyphStrokePoints(
        outerPathEl,
        innerEls,
        layout.fontSize
      );

      rawSegments.push({
        glyphIndex,
        bbox,
        isVertical,
        strokePoints,
        weight: Math.max(24, isVertical ? bbox.height * 0.65 : bbox.width),
      });

      const fillEl = fillRefs.current.get(glyph.id);
      if (fillEl) {
        fillEl.style.fillOpacity = "1";
      }
      const clipRect = clipRectRefs.current.get(glyph.id);
      if (clipRect) {
        clipRect.setAttribute("width", isVertical ? `${glyph.width + 20}` : "0");
        clipRect.setAttribute(
          "height",
          isVertical ? "0" : `${layout.fontSize + 100}`
        );
      }
    });

    if (rawSegments.length === 0) {
      return;
    }

    // Crisp, energetic writing speed (~0.25s per glyph, ~2.75s for WAJIO TAUSIF)
    const targetDurationMs =
      (durationSeconds ??
        Math.min(4.6, Math.max(1.8, layout.glyphs.length * 0.25))) * 1000;

    const glideMs = Math.min(36, targetDurationMs / (rawSegments.length * 3));
    const totalGlideMs = glideMs * Math.max(0, rawSegments.length - 1);
    const writingBudgetMs = Math.max(400, targetDurationMs - totalGlideMs);
    const totalWeight = rawSegments.reduce((acc, s) => acc + s.weight, 0);

    const segments: GlyphSegment[] = [];
    let cursorMs = 0;
    rawSegments.forEach((raw, idx) => {
      const writeDur = (raw.weight / totalWeight) * writingBudgetMs;
      const writeStart = cursorMs;
      const writeEnd = writeStart + writeDur;
      const isLast = idx === rawSegments.length - 1;
      const glideEnd = isLast ? writeEnd : writeEnd + glideMs;
      segments.push({
        glyphIndex: raw.glyphIndex,
        bbox: raw.bbox,
        isVertical: raw.isVertical,
        strokePoints: raw.strokePoints,
        writeStart,
        writeEnd,
        glideEnd,
      });
      cursorMs = glideEnd;
    });

    const projectToPixels = (svgX: number, svgY: number) => {
      const svgEl = svgRef.current;
      const containerEl = containerRef.current;
      if (!svgEl || !containerEl) return { x: 0, y: 0 };
      const ctm = svgEl.getScreenCTM();
      if (!ctm) return { x: 0, y: 0 };
      const rect = containerEl.getBoundingClientRect();
      return {
        x: ctm.a * svgX + ctm.c * svgY + ctm.e - rect.left,
        y: ctm.b * svgX + ctm.d * svgY + ctm.f - rect.top,
      };
    };

    const startDelayMs = 120;
    const startTs = performance.now() + startDelayMs;
    let rafId = 0;

    const tick = (now: number) => {
      if (now < startTs) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startTs;
      let penPt: Point2D | null = null;
      let penAhead: Point2D | null = null;
      let penBehind: Point2D | null = null;

      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        const glyph = layout.glyphs[seg.glyphIndex];
        const clipRect = clipRectRefs.current.get(glyph.id);

        if (elapsed >= seg.writeEnd) {
          if (clipRect) {
            clipRect.setAttribute("width", `${glyph.width + 20}`);
            clipRect.setAttribute("height", `${layout.fontSize + 100}`);
          }
          if (elapsed < seg.glideEnd && i < segments.length - 1) {
            const nextSeg = segments[i + 1];
            const fromPt = seg.strokePoints[seg.strokePoints.length - 1];
            const toPt = nextSeg.strokePoints[0];
            const gt = Math.min(
              1,
              Math.max(0, (elapsed - seg.writeEnd) / Math.max(1, seg.glideEnd - seg.writeEnd))
            );
            const arcLift = Math.sin(gt * Math.PI) * -6;
            penPt = {
              x: fromPt.x + (toPt.x - fromPt.x) * gt,
              y: fromPt.y + (toPt.y - fromPt.y) * gt + arcLift,
            };
            penBehind = fromPt;
            penAhead = toPt;
          }
        } else if (elapsed >= seg.writeStart) {
          const segDur = Math.max(1, seg.writeEnd - seg.writeStart);
          const t = Math.min(1, Math.max(0, (elapsed - seg.writeStart) / segDur));
          const pt = sampleStroke(seg.strokePoints, t);
          penPt = pt;
          penBehind = sampleStroke(seg.strokePoints, Math.max(0, t - 0.08));
          penAhead = sampleStroke(seg.strokePoints, Math.min(1, t + 0.08));

          if (clipRect) {
            if (seg.isVertical) {
              clipRect.setAttribute("width", `${glyph.width + 20}`);
              clipRect.setAttribute("height", `${Math.max(0, pt.y + 42)}`);
            } else {
              clipRect.setAttribute(
                "width",
                `${Math.max(0, pt.x - (glyph.x - 6) + 1)}`
              );
              clipRect.setAttribute("height", `${layout.fontSize + 100}`);
            }
          }
        }
      }

      const penEl = penRef.current;
      if (penEl && penPt && penAhead && penBehind) {
        const { x, y } = projectToPixels(penPt.x, penPt.y);
        const dy = penAhead.y - penBehind.y;
        const dx = penAhead.x - penBehind.x;
        const angleRad = Math.atan2(dy, dx);
        const tilt = Math.max(-20, Math.min(10, -10 + Math.sin(angleRad) * 8));

        penEl.style.opacity = "1";
        penEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      }

      if (elapsed < cursorMs) {
        rafId = requestAnimationFrame(tick);
      } else {
        for (const glyph of layout.glyphs) {
          const clipRect = clipRectRefs.current.get(glyph.id);
          if (clipRect) {
            clipRect.setAttribute("width", `${glyph.width + 20}`);
            clipRect.setAttribute("height", `${layout.fontSize + 100}`);
          }
        }
        if (penEl) {
          const lastSeg = segments[segments.length - 1];
          const endPt = lastSeg.strokePoints[lastSeg.strokePoints.length - 1];
          const { x, y } = projectToPixels(endPt.x, endPt.y);
          penEl.style.transform = `translate3d(${(x + 14).toFixed(1)}px, ${(y - 20).toFixed(1)}px, 0) rotate(-22deg)`;
          penEl.style.opacity = "0";
        }
        setFinished(true);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [layout, reducedMotion, durationSeconds]);

  // Fallback if font fails to load (never hide the heading)
  if (fontError) {
    return <span className={`inline-block ${className}`}>{text}</span>;
  }

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Accessible full text for screen readers & SEO */}
      <span className="sr-only">{text}</span>

      {/* Exact invisible typography sizer to guarantee zero layout shift */}
      <div ref={containerRef} className="relative inline-block">
        <span aria-hidden="true" className="invisible block whitespace-nowrap">
          {text}
        </span>

        {/* Dynamic SVG glyph outlines & fills */}
        {layout && layout.glyphs.length > 0 && (
          <svg
            ref={svgRef}
            aria-hidden="true"
            viewBox={layout.viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id={`ink-fill-${uid}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="65%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.92" />
              </linearGradient>

              <linearGradient
                id={`ink-stroke-${uid}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
              {layout.glyphs.map((glyph) => (
                <clipPath
                  key={`clip-${glyph.id}`}
                  id={`glyph-clip-${uid}-${glyph.id}`}
                >
                  <rect
                    ref={(el) => {
                      if (el) clipRectRefs.current.set(glyph.id, el);
                    }}
                    x={glyph.x - 6}
                    y={-40}
                    width={finished || reducedMotion ? glyph.width + 20 : 0}
                    height={layout.fontSize + 100}
                  />
                </clipPath>
              ))}
            </defs>

            {/* Clipped pure white ink fill synced strictly to pen position */}
            {layout.glyphs.map((glyph) => (
              <path
                key={glyph.id}
                ref={(el) => {
                  if (el) fillRefs.current.set(glyph.id, el);
                }}
                d={glyph.fullPathData}
                fill="#ffffff"
                fillRule="evenodd"
                clipRule="evenodd"
                clipPath={`url(#glyph-clip-${uid}-${glyph.id})`}
              />
            ))}

            {/* Clipped contour paths used for geometry sampling & subtle active emerald edge */}
            {layout.glyphs.map((glyph) =>
              glyph.contours.map((contourD, cIdx) => {
                const key = `${glyph.id}-${cIdx}`;
                return (
                  <path
                    key={key}
                    ref={(el) => {
                      if (el) contourRefs.current.set(key, el);
                    }}
                    d={contourD}
                    fill="none"
                    stroke={`url(#ink-stroke-${uid})`}
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    clipPath={`url(#glyph-clip-${uid}-${glyph.id})`}
                    style={{
                      opacity: finished || reducedMotion ? 0 : 0.75,
                      transition: "opacity 280ms ease",
                    }}
                  />
                );
              })
            )}
          </svg>
        )}

        {/* Fountain pen positioned directly at the active SVG path coordinate */}
        {!reducedMotion && layout && layout.glyphs.length > 0 && (
          <div
            ref={penRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              transition: "opacity 320ms ease",
            }}
            className="pointer-events-none absolute top-0 left-0 z-30 will-change-transform"
          >
            {/* Glowing ink point anchored at (0,0) = exact SVG path coordinate */}
            <span className="absolute -top-1 -left-1 size-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_4px_rgba(110,231,183,0.9)]" />

            {/* Fountain Pen SVG with tip anchored at (0,0) */}
            <svg
              viewBox="0 0 32 32"
              className="size-8 -translate-x-[15.6%] -translate-y-[84.4%] drop-shadow-[0_4px_14px_rgba(16,185,129,0.6)] sm:size-10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.8 3.6a2.4 2.4 0 0 1 3.4 0l2.2 2.2a2.4 2.4 0 0 1 0 3.4L12.5 25.1 5 27l1.9-7.5L22.8 3.6Z"
                fill="#0b1f1c"
                stroke="#6ee7b7"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M19.5 6.9l5.6 5.6"
                stroke="#34d399"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path d="M5 27l3.2-1-2.2-2.2L5 27Z" fill="#6ee7b7" />
            </svg>
          </div>
        )}
      </div>

      {/* Handwritten underline stroke drawn when writing finishes */}
      {showUnderline && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 18"
          preserveAspectRatio="none"
          className="pointer-events-none mx-auto mt-1 h-2.5 w-[72%] overflow-visible sm:h-3"
        >
          <motion.path
            d="M 6 11 Q 140 3 260 10 T 394 7"
            fill="none"
            stroke={`url(#sig-underline-${uid})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 0.85 : 0 }}
            animate={
              finished || reducedMotion
                ? { pathLength: 1, opacity: 0.85 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: { duration: 0.65, ease: "easeOut" },
              opacity: { duration: 0.2 },
            }}
          />
          <defs>
            <linearGradient
              id={`sig-underline-${uid}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(110, 231, 183, 0)" />
              <stop offset="35%" stopColor="#6ee7b7" />
              <stop offset="75%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="rgba(103, 232, 249, 0)" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </div>
  );
}
