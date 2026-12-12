import { Nuqta } from "@/components/brand/nuqta";
import { RevealItem } from "@/components/ui/reveal-flag";
import type { Dictionary } from "@/content";

/** Where the break falls in each line, so the seven gaps walk across the page. */
const gapAt = [8, 21, 34, 47, 60, 73, 86];

export function Problem({ t }: { t: Dictionary["problem"] }) {
  return (
    <section className="shell section-y pt-[clamp(2.5rem,5vw,4.5rem)]">
      <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
        <h2 className="type-title lg:col-span-7">{t.title}</h2>
        <p className="type-lead text-stone lg:col-span-5 lg:pt-3">{t.lead}</p>
      </div>

      <p className="type-strong mt-14 flex items-center gap-3 lg:mt-20">
        <Nuqta size={16} />
        {t.start}
      </p>

      <ol className="mt-6">
        {t.gaps.map((gap, i) => (
          <RevealItem key={gap.q} className="pb-9 lg:pb-11">
            {/* The line, its gap, and the dot that closes it */}
            <div aria-hidden="true" className="flex h-7 items-center">
              <span className="h-2 bg-oud" style={{ width: `${gapAt[i]}%` }} />
              <span className="relative flex w-20 shrink-0 items-center justify-center self-stretch sm:w-28">
                <span className="gap-fill absolute inset-x-0 h-2 origin-left bg-firuz rtl:origin-right" />
                <Nuqta size={26} className="gap-dot relative text-firuz [&_path]:[stroke-width:5]" />
              </span>
              <span className="h-2 flex-1 bg-oud" />
            </div>
            <div className="mt-3 grid gap-x-10 gap-y-1 lg:grid-cols-12">
              <h3 className="type-heading lg:col-span-7">{gap.q}</h3>
              <p className="max-w-[60ch] text-stone lg:col-span-5 lg:pt-1.5">{gap.a}</p>
            </div>
          </RevealItem>
        ))}
      </ol>

      <p className="type-strong flex items-center gap-3 text-firuz-deep lg:justify-end">
        <Nuqta size={16} state="verified" />
        {t.end}
      </p>
    </section>
  );
}
