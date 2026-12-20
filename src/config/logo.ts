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

/** A horizontal stroke whose end is cut at the pen angle. */
const bar = (x1: number, x2: number, y: number, w: number) =>
  `M${x1} ${y - w / 2}H${x2}L${(x2 - w * Math.tan(Math.PI / 6)).toFixed(1)} ${y + w / 2}H${x1}Z`;

/** MELD. Its M is three teeth under one line, with two dots above. */
export const wordmark: LogoShape = {
  viewBox: "30 0 762 250",
  stroke: 36,
  lines: ["M48 244V130Q48 98 80 98H216Q248 98 248 130V244", "M148 98V244", "M642 98H706A64 64 0 0 1 706 226H642Z"],
  fills: [
    "M322 80H358V244H322Z",
    bar(350, 444, 98, 36),
    bar(350, 426, 162, 36),
    bar(350, 444, 226, 36),
    tooth(496, 80, 244, 36),
    bar(488, 590, 226, 36),
  ],
  dots: [nuqta(98, 32, 27), nuqta(198, 32, 27)],
};

/** The M on its own. */
export const mark: LogoShape = {
  viewBox: "-20 0 236 236",
  stroke: 28,
  lines: ["M36 220V114Q36 86 64 86H130Q158 86 158 114V220", "M97 86V220"],
  fills: [],
  dots: [nuqta(66, 34, 23), nuqta(128, 34, 23)],
};
