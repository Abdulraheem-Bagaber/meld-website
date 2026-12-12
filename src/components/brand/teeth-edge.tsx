import { useId } from "react";
import { tooth } from "@/config/logo";

/**
 * Section edge built from the teeth of س. A dark or coloured field meets the
 * page like the top line of a Kufic inscription rather than a straight cut.
 */
/** One tall stroke, then three short ones: ن followed by س, repeated. */
const W = 16;
const unit: [x: number, height: number][] = [
  [24, 46],
  [88, 25],
  [120, 25],
  [152, 25],
];

export function TeethEdge({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`block h-12 w-full ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="192" height="48" patternUnits="userSpaceOnUse">
          {unit.map(([x, h]) => (
            <path key={x} d={tooth(x, 48 - h, 48, W)} fill="currentColor" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="48" fill={`url(#${id})`} />
    </svg>
  );
}
