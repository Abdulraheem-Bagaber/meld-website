import { wordmarkArabic, wordmarkLatin, type LogoShape } from "@/config/logo";
import type { Locale } from "@/content";

type Props = {
  className?: string;
  /** Colour of the dots. The line uses currentColor. */
  dots?: string;
};

function Shape({ shape, className, dots = "var(--color-firuz)" }: Props & { shape: LogoShape }) {
  return (
    <svg viewBox={shape.viewBox} className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={shape.stroke}>
        {shape.lines.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="currentColor">
        {shape.fills.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill={dots}>
        {shape.dots.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

/** Decorative by default. Wrap it in a labelled link or heading. */
export function Wordmark({ locale, ...props }: Props & { locale: Locale }) {
  return <Shape shape={locale === "ar" ? wordmarkArabic : wordmarkLatin} {...props} />;
}
