/**
 * Logo and drawing geometry. Everything is built from two parts: a line of
 * constant weight with square ends, and a round dot that marks what is done.
 */

/** A dot centred on (cx, cy). `r` is its size; the circle is drawn a little smaller so dots and squares weigh the same. */
export function dot(cx: number, cy: number, r: number) {
  return ring(cx, cy, Number((r * 0.82).toFixed(1)));
}

/** A vertical stroke with a square top. */
export function tooth(x: number, top: number, bottom: number, w: number) {
  return `M${x - w / 2} ${bottom}V${top}H${x + w / 2}V${bottom}Z`;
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

/** A horizontal stroke with square ends. */
const bar = (x1: number, x2: number, y: number, w: number) => `M${x1} ${y - w / 2}H${x2}V${y + w / 2}H${x1}Z`;

/** MELD, with a full stop in the accent colour. */
export const wordmark: LogoShape = {
  viewBox: "30 40 830 210",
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
  dots: [dot(834, 222, 28)],
};

/** M and its full stop. */
export const mark: LogoShape = {
  viewBox: "0 0 230 236",
  stroke: 28,
  lines: ["M30 220V114Q30 86 58 86H112Q140 86 140 114V220", "M85 86V220"],
  fills: [],
  dots: [dot(186, 204, 24)],
};
