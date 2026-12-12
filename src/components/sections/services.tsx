import { ServiceLink } from "@/components/ui/service-link";
import type { Dictionary } from "@/content";
import { ServiceArt } from "./service-art";

/** Each row leads to the form with that service already chosen. */
export function Services({ t, cta }: { t: Dictionary["services"]; cta: string }) {
  return (
    <section id="services" className="bg-chalk">
      <div className="shell section-y">
        <h2 className="type-title max-w-[15em]">{t.title}</h2>
        <ul className="mt-10 lg:mt-16">
          {t.items.map((item) => (
            <li
              key={item.id}
              className="dot-trigger relative grid grid-cols-[4.5rem_1fr] items-start gap-x-5 border-t border-line py-6 last:border-b sm:grid-cols-[6rem_1fr] sm:gap-x-8 lg:grid-cols-[7rem_5fr_6fr] lg:items-center lg:gap-x-10"
            >
              <ServiceArt id={item.id} className="row-span-2 w-full lg:row-span-1" />
              <h3 className="type-heading">
                <ServiceLink service={item.id} className="decoration-firuz decoration-3 underline-offset-8 after:absolute after:inset-0 hover:underline">
                  {item.name}
                </ServiceLink>
              </h3>
              <p className="mt-1.5 max-w-[46ch] text-stone lg:mt-0">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="type-lead mt-7 flex flex-wrap items-center gap-x-3 lg:mt-9">
          {t.unsure}
          <ServiceLink
            service="unsure"
            className="type-strong inline-flex min-h-11 items-center text-firuz-deep underline decoration-2 underline-offset-[6px] hover:text-oud"
          >
            {cta}
          </ServiceLink>
        </p>
      </div>
    </section>
  );
}
