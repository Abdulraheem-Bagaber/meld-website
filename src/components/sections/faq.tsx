import { Nuqta } from "@/components/brand/nuqta";
import type { Dictionary } from "@/content";

/** Native disclosure elements: accessible, searchable with Ctrl+F, no JavaScript. */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" className="shell section-y lg:grid lg:grid-cols-12 lg:gap-x-10">
      <h2 className="type-title lg:sticky lg:top-28 lg:col-span-4 lg:self-start">{t.title}</h2>
      <div className="mt-8 lg:col-span-8 lg:mt-0">
        {t.items.map((item, i) => (
          <details key={item.q} open={i === 0} className="faq-item group border-t border-line last:border-b">
            <summary className="dot-trigger flex list-none items-start justify-between gap-6 py-5 lg:py-6">
              <h3 className="type-heading text-[clamp(1.2rem,1.05rem+0.6vw,1.5rem)]">{item.q}</h3>
              <Nuqta size={20} className="mt-1.5 text-firuz-deep group-open:[&_path]:[fill-opacity:1]" />
            </summary>
            <p className="max-w-[66ch] pb-7 text-stone">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
