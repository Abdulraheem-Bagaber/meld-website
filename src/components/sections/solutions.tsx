import { Nuqta } from "@/components/brand/nuqta";
import type { Dictionary } from "@/content";
import { DepartmentTabs } from "./department-tabs";

export function Solutions({ t, industries }: { t: Dictionary["solutions"]; industries: Dictionary["industries"] }) {
  return (
    <section id="solutions" className="shell section-y">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className="type-title lg:col-span-7">{t.title}</h2>
        <p className="type-lead text-stone lg:col-span-5">{t.lead}</p>
      </div>

      <DepartmentTabs t={t} />

      <div className="mt-24 lg:mt-32">
        <h3 className="type-heading max-w-[32rem]">{industries.title}</h3>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {industries.items.map((item) => (
            <li key={item.name} className="flex gap-3">
              <Nuqta size={12} className="mt-2 text-firuz-deep" />
              <span>
                <span className="type-strong block text-[1.25rem] leading-snug">{item.name}</span>
                <span className="text-stone">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="type-small mt-8 text-stone">{industries.note}</p>
      </div>
    </section>
  );
}
