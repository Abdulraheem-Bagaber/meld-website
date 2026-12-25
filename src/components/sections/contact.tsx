import { brand } from "@/config/brand";
import type { Dictionary, Locale } from "@/content";
import { ContactForm } from "./contact-form";

export function Contact({ t, services, locale }: { t: Dictionary["contact"]; services: Dictionary["services"]["items"]; locale: Locale }) {
  return (
    <section id="contact" className="on-firuz bg-firuz">
      <div className="shell section-y grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="type-title">{t.title}</h2>
          <p className="type-lead mt-6 max-w-[30rem]">{t.lead}</p>
          <p className="mt-4 max-w-[30rem]">{t.next}</p>
          {brand.contact.email && (
            <p className="mt-8">
              {t.emailUs}{" "}
              <a href={`mailto:${brand.contact.email}`} className="type-strong underline underline-offset-4">
                <bdi>{brand.contact.email}</bdi>
              </a>
            </p>
          )}
        </div>
        <div className="relative self-start rounded-[14px] bg-plaster p-5 sm:p-9">
          <ContactForm t={t.form} locale={locale} services={services.map(({ id, name }) => ({ id, name }))} />
        </div>
      </div>
    </section>
  );
}
