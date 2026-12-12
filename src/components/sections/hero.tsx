import { ButtonLink } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/content";
import { WordDiagram } from "./word-diagram";

export function Hero({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section className="shell pt-10 pb-16 sm:pt-14 lg:pb-24">
      <div className="grid gap-x-10 gap-y-7 lg:grid-cols-12 lg:items-end">
        <h1 className="type-display lg:col-span-8 lg:pe-8">{t.hero.title}</h1>
        <div className="lg:col-span-4">
          <p className="type-lead max-w-[34rem] text-stone">{t.hero.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="#contact">{t.nav.cta}</ButtonLink>
            <ButtonLink href="#services" variant="quiet">
              {t.hero.secondary}
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="mt-12 lg:mt-14">
        <WordDiagram t={t.hero.diagram} lang={locale} />
      </div>
    </section>
  );
}
