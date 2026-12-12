import { TeethEdge } from "@/components/brand/teeth-edge";
import { brand } from "@/config/brand";
import type { Dictionary, Locale } from "@/content";
import { ContactForm } from "./contact-form";

export function Contact({ t, services, locale }: { t: Dictionary["contact"]; services: Dictionary["services"]["items"]; locale: Locale }) {
  return (
    <section id="contact">
      <TeethEdge className="text-oud" />
      <div className="bg-oud text-plaster">
        <div className="shell grid gap-x-10 gap-y-12 py-[clamp(4rem,8vw,7.5rem)] lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pe-6">
            <h2 className="type-title">{t.title}</h2>
            <p className="type-lead mt-6 text-sand">{t.lead}</p>
            <h3 className="type-strong mt-12">{t.nextTitle}</h3>
            <ol className="mt-2">
              {t.next.map((step, i) => (
                <li key={step} className="flex gap-4 border-t border-oud-line py-3 first:border-t-0">
                  <span className="type-strong tabular-nums text-firuz-bright">{i + 1}</span>
                  <span className="text-pretty">{step}</span>
                </li>
              ))}
            </ol>
            {brand.contact.email && (
              <p className="on-dark mt-8">
                {t.emailUs}{" "}
                <a href={`mailto:${brand.contact.email}`} className="type-strong text-firuz-bright underline underline-offset-4">
                  <bdi>{brand.contact.email}</bdi>
                </a>
              </p>
            )}
          </div>
          <div className="relative bg-plaster p-5 text-oud sm:p-9 lg:col-span-7">
            <ContactForm t={t.form} locale={locale} services={services.map(({ id, name }) => ({ id, name }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
