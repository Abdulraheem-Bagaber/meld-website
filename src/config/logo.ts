/**
 * Logo geometry. Everything is built from two parts: a single line of constant
 * weight, and the nuqta, the slanted dot a reed pen makes. Line ends are cut at
 * the same 30 degree angle as the dot.
 */

/** The dot, centred on (cx, cy) with half-diagonal r. */
export function nuqta(cx: number, cy: number, r: number) {
  const points = [-105, -15, 75, 165].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

/** A vertical stroke whose top is cut at the pen angle. */
export function tooth(x: number, top: number, bottom: number, w: number) {
  const drop = w * Math.tan(Math.PI / 6);
  return `M${x - w / 2} ${bottom}V${top}L${x + w / 2} ${(top + drop).toFixed(1)}V${bottom}Z`;
}

/** A ring drawn as a path, starting at its lowest point and running clockwise. */
export function ring(cx: number, cy: number, r: number) {
  return `M${cx} ${cy + r}A${r} ${r} 0 1 1 ${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx} ${cy + r}Z`;
}

export type LogoShape = {
  viewBox: string;
  stroke: number;
  /** Stroked paths */
  lines: string[];
  /** Filled paths in the line colour */
  fills: string[];
  /** Filled paths in the accent colour */
  dots: string[];
};

export const wordmarkLatin: LogoShape = {
  viewBox: "26 0 876 304",
  stroke: 36,
  lines: [
    "M48 148Q48 86 102 86Q156 86 156 148V244",
    ring(272, 156, 70),
    "M497 108Q478 86 447 86Q402 86 402 120Q402 151 447 156Q492 161 492 192Q492 226 447 226Q410 226 393 203",
    ring(616, 156, 70),
    ring(810, 156, 70),
    "M880 150V246Q880 284 842 284H748",
  ],
  fills: [
    tooth(48, 62, 244, 36),
    tooth(342, 62, 244, 36),
    tooth(686, 62, 244, 36),
    tooth(880, 62, 160, 36),
  ],
  dots: [nuqta(776, 30, 27), nuqta(844, 30, 27)],
};

export const wordmarkArabic: LogoShape = {
  viewBox: "156 8 1186 428",
  stroke: 44,
  lines: [
    "M1300 190V272Q1300 300 1272 300H520",
    ring(450, 230, 70),
    "M520 230V362Q520 412 470 412H230Q180 412 180 362V320",
  ],
  fills: [
    tooth(1300, 112, 200, 44),
    tooth(1010, 146, 300, 44),
    tooth(880, 146, 300, 44),
    tooth(750, 146, 300, 44),
    tooth(180, 276, 330, 44),
  ],
  dots: [nuqta(1300, 46, 34), nuqta(406, 88, 34), nuqta(494, 88, 34)],
};

/** ق, which is also a Latin q. */
export const mark: LogoShape = {
  viewBox: "-20 0 236 236",
  stroke: 28,
  lines: [ring(116, 120, 42), "M158 120V184Q158 214 128 214H66Q36 214 36 184V170"],
  fills: [tooth(36, 146, 176, 28)],
  dots: [nuqta(86, 32, 25), nuqta(146, 32, 25)],
};
