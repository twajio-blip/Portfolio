import {
  parse as parseFont,
  type Font,
  type Glyph,
  type PathCommand,
} from "opentype.js";

export interface GlyphVector {
  id: string;
  char: string;
  fullPathData: string;
  contours: string[];
  x: number;
  width: number;
}

export interface TextVectorLayout {
  text: string;
  fontSize: number;
  viewBox: string;
  width: number;
  height: number;
  baselineY: number;
  glyphs: GlyphVector[];
}

const fontCache = new Map<string, Promise<Font>>();

/**
 * Loads and caches an OpenType/WOFF font file in the browser via fetch + opentype.parse.
 */
export function loadHeadingFont(
  fontUrl = "/fonts/space-grotesk-700.woff"
): Promise<Font> {
  const existing = fontCache.get(fontUrl);
  if (existing) return existing;

  const promise = fetch(fontUrl)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch font: ${fontUrl} (${res.status})`);
      }
      const buffer = await res.arrayBuffer();
      return parseFont(buffer);
    })
    .catch((err) => {
      fontCache.delete(fontUrl);
      throw err;
    });

  fontCache.set(fontUrl, promise);
  return promise;
}

function commandToSvg(cmd: PathCommand): string {
  switch (cmd.type) {
    case "M":
      return `M${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)}`;
    case "L":
      return `L${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)}`;
    case "C":
      return `C${cmd.x1.toFixed(2)} ${cmd.y1.toFixed(2)} ${cmd.x2.toFixed(2)} ${cmd.y2.toFixed(2)} ${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)}`;
    case "Q":
      return `Q${cmd.x1.toFixed(2)} ${cmd.y1.toFixed(2)} ${cmd.x.toFixed(2)} ${cmd.y.toFixed(2)}`;
    case "Z":
      return "Z";
  }
}

/**
 * Splits a single OpenType glyph path into individual closed/open contours
 * so the pen can trace outer outlines and inner counters sequentially.
 */
function splitPathContours(commands: PathCommand[]): string[] {
  const contours: string[] = [];
  let current: string[] = [];

  for (const cmd of commands) {
    if (cmd.type === "M" && current.length > 0) {
      current.push("Z");
      contours.push(current.join(" "));
      current = [];
    }
    current.push(commandToSvg(cmd));
    if (cmd.type === "Z") {
      contours.push(current.join(" "));
      current = [];
    }
  }

  if (current.length > 0) {
    current.push("Z");
    contours.push(current.join(" "));
  }

  return contours.filter(Boolean);
}

/**
 * Converts arbitrary text into per-glyph SVG outline vectors and a tight viewBox
 * using the actual Space Grotesk font metrics, kerning, and letter-spacing.
 */
export function buildTextVectorLayout(
  font: Font,
  text: string,
  options?: {
    fontSize?: number;
    letterSpacingEm?: number;
    padding?: number;
  }
): TextVectorLayout {
  const fontSize = options?.fontSize ?? 100;
  const letterSpacingEm = options?.letterSpacingEm ?? 0.035;
  const padding = options?.padding ?? 6;
  const scale = fontSize / font.unitsPerEm;
  const baselineY = fontSize;
  const letterSpacingPx = letterSpacingEm * fontSize;

  const glyphs: GlyphVector[] = [];
  let cursorX = 0;
  let prevGlyph: Glyph | null = null;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const chars = Array.from(text);

  chars.forEach((char, idx) => {
    const glyph = font.charToGlyph(char);

    if (prevGlyph) {
      cursorX += font.getKerningValue(prevGlyph, glyph) * scale;
    }

    const advance = (glyph.advanceWidth ?? font.unitsPerEm * 0.5) * scale;

    if (!/\s/.test(char)) {
      const glyphPath = glyph.getPath(cursorX, baselineY, fontSize);
      const contours = splitPathContours(glyphPath.commands);
      const fullPathData = contours.join(" ");

      if (fullPathData && contours.length > 0) {
        const bbox = glyphPath.getBoundingBox();
        if (Number.isFinite(bbox.x1) && Number.isFinite(bbox.x2)) {
          minX = Math.min(minX, bbox.x1);
          minY = Math.min(minY, bbox.y1);
          maxX = Math.max(maxX, bbox.x2);
          maxY = Math.max(maxY, bbox.y2);
        }

        glyphs.push({
          id: `${idx}-${char}`,
          char,
          fullPathData,
          contours,
          x: cursorX,
          width: advance,
        });
      }
    }

    cursorX += advance + (idx < chars.length - 1 ? letterSpacingPx : 0);
    prevGlyph = glyph;
  });

  if (glyphs.length === 0 || !Number.isFinite(minX)) {
    const fallbackWidth = Math.max(cursorX, 100);
    return {
      text,
      fontSize,
      viewBox: `0 0 ${fallbackWidth.toFixed(2)} ${fontSize.toFixed(2)}`,
      width: fallbackWidth,
      height: fontSize,
      baselineY,
      glyphs: [],
    };
  }

  const vbX = minX - padding;
  const vbY = minY - padding;
  const vbW = maxX - minX + padding * 2;
  const vbH = maxY - minY + padding * 2;

  return {
    text,
    fontSize,
    viewBox: `${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`,
    width: vbW,
    height: vbH,
    baselineY,
    glyphs,
  };
}
