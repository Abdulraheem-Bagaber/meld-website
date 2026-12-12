import { TeethEdge } from "@/components/brand/teeth-edge";
import { ServiceCta } from "@/components/ui/service-cta";
import { nuqta } from "@/config/logo";
import type { Dictionary } from "@/content";

const DAYS = 28;
const x = (day: number) => 14 + day * 28 + Math.floor(day / 7) * 14;
const width = x(DAYS - 1) + 14;

/** Four weeks, Sunday to Saturday. Filled dots are days with work on them. */
function Month({ days }: { days: number[] }) {
  return (
    <svg viewBox={`0 0 ${width} 28`} className="block w-full rtl:-scale-x-100" aria-hidden="true" focusable="false">
      {Array.from({ length: DAYS }, (_, day) =>
        days.includes(day) ? (
          <path key={day} d={nuqta(x(day), 14, 13)} fill="var(--color-oud)" />
        ) : (
          <path key={day} d={nuqta(x(day), 14, 3.5)} fill="var(--color-oud)" opacity={0.45} />
        ),
      )}
    </svg>
  );
}

export function Managed({ t }: { t: Dictionary["managed"] }) {
  return (
    <section className="on-firuz">
      <TeethEdge className="text-firuz" />
      <div className="bg-firuz">
        <div className="shell section-y pt-[clamp(4rem,8vw,7.5rem)]">
          <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 className="type-title lg:col-span-7">{t.title}</h2>
            <p className="type-lead lg:col-span-5">{t.lead}</p>
          </div>

          <div className="mt-14 lg:mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
              <h3 className="type-heading">{t.chartTitle}</h3>
              <p className="type-small">{t.chartNote}</p>
            </div>
            <div aria-hidden="true" className="type-small mt-6 hidden lg:grid lg:grid-cols-12 lg:gap-x-10">
              <div className="col-span-8 col-start-5 grid grid-cols-4 gap-[1.6%]">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n}>
                    {t.week} {n}
                  </span>
                ))}
              </div>
            </div>
            <dl className="mt-4 lg:mt-2">
              {t.rows.map((row) => (
                <div key={row.name} className="grid gap-x-10 gap-y-3 border-t border-oud/30 py-4 lg:grid-cols-12 lg:items-center">
                  <dt className="flex flex-wrap items-baseline justify-between gap-x-4 lg:col-span-4 lg:block">
                    <span className="type-strong lg:block">{row.name}</span>
                    <span className="type-small">{row.summary}</span>
                  </dt>
                  <dd className="lg:col-span-8">
                    <Month days={row.days} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-8 lg:mt-20 lg:grid-cols-12">
            {t.ways.map((way) => (
              <div key={way.name} className="lg:col-span-4">
                <h3 className="type-heading">{way.name}</h3>
                <p className="mt-2 max-w-[46ch]">{way.text}</p>
              </div>
            ))}
            <div className="lg:col-span-4 lg:self-end lg:text-end">
              <ServiceCta service="managed" variant="dark">
                {t.cta}
              </ServiceCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
