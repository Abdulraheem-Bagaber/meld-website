import { Wordmark } from "@/components/brand/logo";
import { LanguageLink } from "@/components/ui/language-link";
import { brand } from "@/config/brand";
import type { Dictionary, Locale } from "@/content";

const link = "inline-flex min-h-9 items-center text-sand transition-colors duration-150 hover:text-plaster";

export function Footer({ t, locale }: { t: Dictionary; locale: Locale }) {
  const { contact, social, legal } = brand;
  const explore = [
    [t.nav.solutions, "#solutions"],
    [t.nav.process, "#process"],
    [t.nav.qa, "#qa"],
    [t.nav.faq, "#faq"],
  ];

  return (
    <footer className="on-dark overflow-hidden bg-oud text-plaster">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-12 border-t border-oud-line pt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-heading">{brand.tagline[locale]}</p>
            <p className="mt-3 max-w-[36ch] text-sand">{t.footer.about}</p>
            <p className="type-small mt-8 max-w-[44ch] text-sand">{t.footer.story}</p>
          </div>

          <nav aria-label={t.a11y.footerNav} className="type-small grid gap-x-10 gap-y-10 sm:grid-cols-[3fr_2fr_2fr] lg:col-span-7">
            <div>
              <h2 className="type-strong font-sans">{t.footer.services}</h2>
              <ul className="mt-2">
                {t.services.items.map((item) => (
                  <li key={item.id}>
                    <a href="#services" className={link}>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="type-strong font-sans">{t.footer.explore}</h2>
              <ul className="mt-2">
                {explore.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className={link}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="type-strong font-sans">{t.footer.contact}</h2>
              <ul className="mt-2">
                <li>
                  <a href="#contact" className={link}>
                    {t.footer.inquiry}
                  </a>
                </li>
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className={link}>
                      <bdi>{contact.email}</bdi>
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className={link}>
                      <bdi dir="ltr">{contact.phone}</bdi>
                    </a>
                  </li>
                )}
                {contact.location && <li className="py-1.5 text-sand">{contact.location[locale]}</li>}
                {social.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} rel="me noopener" className={link}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <h2 className="type-strong mt-7 font-sans">{t.footer.language}</h2>
              <LanguageLink locale={locale} label={t.a11y.switchTo} className={link} />
            </div>
          </nav>
        </div>

        {/* Both names, sharing one baseline */}
        <div dir="ltr" className="mt-20 flex items-end justify-between gap-[6%] lg:mt-28" aria-hidden="true">
          <Wordmark locale="en" className="w-[42%]" />
          <Wordmark locale="ar" className="w-[46%]" />
        </div>

        <div className="type-small mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-oud-line py-7 text-sand">
          <p>
            © {brand.copyrightYear} {brand.name[locale]}. {t.footer.rights}
          </p>
          {legal.length > 0 && (
            <ul className="flex gap-6">
              {legal.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
