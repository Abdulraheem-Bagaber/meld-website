import { Nuqta } from "@/components/brand/nuqta";
import type { Dictionary } from "@/content";

/** Eight commitments set as one running text, separated by dots. */
export function Why({ t }: { t: Dictionary["why"] }) {
  return (
    <section className="shell section-y">
      <h2 className="type-title">{t.title}</h2>
      <ul className="mt-10 max-w-[76rem] text-[clamp(1.375rem,1rem+1.5vw,2.25rem)] leading-[1.42] tracking-[-0.012em] lg:mt-14 rtl:leading-[1.7] rtl:tracking-normal">
        {t.points.map((point) => {
          // Keep each dot on the same line as the word it follows.
          const cut = point.rest.lastIndexOf(" ") + 1;
          return (
            <li key={point.lead} className="inline">
              <strong className="type-strong font-display">{point.lead}</strong>{" "}
              <span className="text-stone">
                {point.rest.slice(0, cut)}
                <span className="whitespace-nowrap">
                  {point.rest.slice(cut)}
                  <Nuqta state="verified" className="ms-[0.5em] me-[0.35em] inline-block size-[0.5em] align-[0.12em] text-firuz" />
                </span>
              </span>{" "}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
