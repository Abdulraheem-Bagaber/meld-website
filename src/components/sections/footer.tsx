import { Wordmark } from "@/components/brand/logo";
import { LanguageLink } from "@/components/ui/language-link";
import { brand } from "@/config/brand";
import type { Dictionary, Locale } from "@/content";

const link = "inline-flex min-h-11 items-center text-sand transition-colors duration-150 hover:text-plaster";

export function Footer({ t, locale }: { t: Dictionary; locale: Locale }) {
  const { contact, social, legal } = brand;
  const links: [label: string, href: string][] = [
    [t.nav.solutions, "#solutions"],
    [t.nav.services, "#services"],
    [t.nav.why, "#why"],
    [t.nav.process, "#process"],
    [t.footer.contact, "#contact"],
    ...social.map((item): [string, string] => [item.label, item.href]),
    ...legal.map((item): [string, string] => [item.label[locale], item.href]),
  ];

  return (
    <footer className="on-dark bg-oud text-plaster">
      <div className="shell pt-16 pb-6 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div>
            <Wordmark className="h-auto w-[min(100%,20rem)] sm:h-28 sm:w-auto" />
            <p className="type-lead mt-6 text-sand">{brand.tagline[locale]}</p>
          </div>
          {(contact.email || contact.phone || contact.location) && (
            <ul className="type-small">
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
              {contact.location && <li className="py-2.5 text-sand">{contact.location[locale]}</li>}
            </ul>
          )}
        </div>
        <div className="type-small mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-oud-line pt-4">
          <nav aria-label={t.a11y.footerNav}>
            <ul className="flex flex-wrap gap-x-7">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className={link}>
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <LanguageLink locale={locale} label={t.a11y.switchTo} className={link} />
              </li>
            </ul>
          </nav>
          <p className="text-sand">
            © {brand.copyrightYear} {brand.name[locale]}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
