import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Integrations } from "@/components/sections/integrations";
import { Managed } from "@/components/sections/managed";
import { Problem } from "@/components/sections/problem";
import { Process } from "@/components/sections/process";
import { Qa } from "@/components/sections/qa";
import { Services } from "@/components/sections/services";
import { Solutions } from "@/components/sections/solutions";
import { Why } from "@/components/sections/why";
import { brand, siteUrl } from "@/config/brand";
import { getDictionary, isLocale, type Dictionary, type Locale } from "@/content";

function structuredData(t: Dictionary, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: brand.name.en,
        alternateName: brand.name.ar,
        url: siteUrl,
        logo: `${siteUrl}/icon-512.png`,
        description: t.meta.description,
        ...(brand.contact.email && { email: brand.contact.email }),
        ...(brand.social.length > 0 && { sameAs: brand.social.map((s) => s.href) }),
      },
      {
        "@type": "WebSite",
        url: `${siteUrl}/${locale}`,
        name: brand.name[locale],
        inLanguage: locale,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      ...t.services.items.map((item) => ({
        "@type": "Service",
        name: item.name,
        description: item.body,
        provider: { "@id": `${siteUrl}/#organization` },
      })),
    ],
  };
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="type-strong sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-oud focus:px-5 focus:py-3 focus:text-plaster"
      >
        {t.a11y.skip}
      </a>
      <Header nav={t.nav} a11y={t.a11y} locale={locale} brandName={brand.name[locale]} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero t={t} locale={locale} />
        <Problem t={t.problem} />
        <Services t={t.services} />
        <Qa t={t.qa} />
        <Solutions t={t.solutions} industries={t.industries} />
        <Integrations t={t.integrations} />
        <Process t={t.process} />
        <Why t={t.why} />
        <Managed t={t.managed} />
        <Faq t={t.faq} />
        <Contact t={t.contact} services={t.services.items} locale={locale} />
      </main>
      <Footer t={t} locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(t, locale)).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
