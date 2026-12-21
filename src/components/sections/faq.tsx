import { StatusDot } from "@/components/brand/status-dot";
import type { Dictionary } from "@/content";

/** Native disclosure elements: accessible, searchable with Ctrl+F, no JavaScript. */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" className="shell pb-[clamp(4.5rem,9vw,8.5rem)] lg:grid lg:grid-cols-12 lg:gap-x-10">
      <h2 className="type-heading lg:col-span-4 lg:pt-3.5">{t.title}</h2>
      <div className="mt-5 lg:col-span-8 lg:mt-0">
        {t.items.map((item) => (
          <details key={item.q} className="faq-item border-t border-line last:border-b">
            <summary className="dot-trigger flex min-h-16 list-none items-center justify-between gap-6 py-4">
              <h3 className="type-lead type-strong font-sans">{item.q}</h3>
              <StatusDot size={18} className="text-firuz-deep" />
            </summary>
            <p className="max-w-[60ch] pb-6 text-stone">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
