import { nuqta } from "@/config/logo";

export type NuqtaState = "claimed" | "verified" | "failed";

const outline = nuqta(31, 31, 26);
const cross = "M9 19L53 43M43 9L19 53";

/**
 * The brand's status mark. Shape carries the meaning, not only colour:
 * hollow is claimed, filled is verified, a cross at the pen angle is failed.
 */
export function Nuqta({
  state = "claimed",
  size = 14,
  className = "",
}: {
  state?: NuqtaState;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 62 62"
      width={size}
      height={size}
      data-state={state}
      className={`nuqta ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={state === "failed" ? cross : outline} />
    </svg>
  );
}
