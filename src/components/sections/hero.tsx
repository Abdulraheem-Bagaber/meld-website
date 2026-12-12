import { ButtonLink } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/content";
import { Mosaic } from "./mosaic";

export function Hero({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section className="hero lg:grid lg:items-stretch">
      <div className="hero-text flex flex-col justify-center pt-10 pb-12 sm:pt-14 lg:py-12">
        <h1 className="type-display">
          {t.hero.title.map((line, i) => (
            <span key={line} className="block text-balance">
              {i > 0 && " "}
              {line}
            </span>
          ))}
        </h1>
        <p className="type-lead mt-6 max-w-[30rem] text-stone lg:mt-8">{t.hero.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
          <ButtonLink href="#contact">{t.nav.cta}</ButtonLink>
          <ButtonLink href="#solutions" variant="quiet" className="max-sm:px-5! max-sm:[&_svg]:hidden">
            {t.hero.secondary}
          </ButtonLink>
        </div>
      </div>
      <Mosaic t={t.hero} locale={locale} />
    </section>
  );
}
