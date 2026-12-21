import { dot } from "@/config/logo";

export type DotState = "claimed" | "verified" | "failed";

const outline = dot(31, 31, 26);
const cross = "M15 15L47 47M47 15L15 47";

/**
 * The status mark. Shape carries the meaning, not only colour:
 * hollow is open, filled is done, a cross is "did not happen".
 */
export function StatusDot({
  state = "claimed",
  size = 14,
  className = "",
}: {
  state?: DotState;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 62 62"
      width={size}
      height={size}
      data-state={state}
      className={`status-dot ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={state === "failed" ? cross : outline} />
    </svg>
  );
}
