import { TeethEdge } from "@/components/brand/teeth-edge";
import type { Dictionary } from "@/content";
import { QaCheck } from "./qa-check";

export function Qa({ t }: { t: Dictionary["qa"] }) {
  return (
    <section id="qa" className="on-dark">
      <TeethEdge className="bg-chalk text-oud" />
      <div className="bg-oud text-plaster">
        <div className="shell section-y pt-[clamp(4rem,8vw,7.5rem)]">
          <h2 className="type-title max-w-[62rem]">{t.title}</h2>
          <p className="type-lead mt-6 max-w-[38rem] text-sand">{t.lead}</p>

          <QaCheck t={t} />

          <div className="mt-20 lg:mt-28 lg:grid lg:grid-cols-12 lg:gap-x-14">
            <h3 className="type-heading lg:col-span-3">{t.criteriaTitle}</h3>
            <dl className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:col-span-9 lg:mt-0 lg:grid-cols-3">
              {t.criteria.map((item) => (
                <div key={item.name} className="border-t border-oud-line py-5">
                  <dt className="type-strong">{item.name}</dt>
                  <dd className="type-small mt-1 max-w-[32ch] text-sand">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
