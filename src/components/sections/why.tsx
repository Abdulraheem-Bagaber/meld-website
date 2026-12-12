import { Nuqta } from "@/components/brand/nuqta";
import { TeethEdge } from "@/components/brand/teeth-edge";
import type { Dictionary } from "@/content";

type Example = Dictionary["why"]["example"];

/** One afternoon in a calendar, with or without the booking the agent promised. */
function Day({ t, booked }: { t: Example; booked: boolean }) {
  return (
    <div>
      <p className="type-strong flex items-center gap-2.5">
        <Nuqta size={17} state={booked ? "verified" : "failed"} className={booked ? "text-firuz-bright" : "text-lac-bright"} />
        {booked ? t.verified : t.claimed}
      </p>
      <div className="mt-3 overflow-hidden rounded-[10px] bg-plaster text-oud">
        <p className="type-strong bg-sand px-4 py-2.5">{t.day}</p>
        <ul className="px-3 sm:px-4">
          {t.hours.map((hour, i) => (
            <li key={hour} className="flex min-h-14 items-center gap-2 border-t border-line first:border-t-0 sm:gap-3">
              <span className="type-small w-9 shrink-0 rtl:w-10 tabular-nums text-stone">{hour}</span>
              {i === 1 && (
                <span
                  className={`type-strong flex min-h-10 flex-1 items-center rounded-[6px] px-2.5 sm:px-3 ${
                    booked ? "bg-firuz" : "border-2 border-dashed border-lac text-lac"
                  }`}
                >
                  {booked ? t.booking : t.empty}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Why({ t }: { t: Dictionary["why"] }) {
  return (
    <section id="why" className="on-dark bg-chalk">
      <TeethEdge className="text-oud" />
      <div className="bg-oud text-plaster">
        <div className="shell section-y">
          <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <h2 className="type-title">{t.title}</h2>
              <p className="type-lead mt-6 max-w-[34rem] text-sand">{t.lead}</p>
            </div>

            <figure>
              <p className="type-lead type-strong w-fit max-w-full rounded-[20px] rounded-es-none bg-zafaran px-6 py-4 text-oud">{t.example.reply}</p>
              <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-6">
                <Day t={t.example} booked={false} />
                <Day t={t.example} booked />
              </div>
              <figcaption className="type-small mt-4 text-sand">{t.example.label}</figcaption>
            </figure>
          </div>

          <ul className="mt-16 grid gap-x-12 gap-y-9 md:grid-cols-3 lg:mt-24">
            {t.points.map((point) => (
              <li key={point.name}>
                <h3 className="type-heading">{point.name}</h3>
                <p className="mt-2 max-w-[36ch] text-sand">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
