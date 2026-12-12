import { ServiceExplorer } from "./service-explorer";
import type { Dictionary } from "@/content";
import { ServiceArt } from "./service-art";

export function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" className="bg-chalk">
      <div className="shell section-y">
        <div className="max-w-[54rem]">
          <h2 className="type-title">{t.title}</h2>
          <p className="type-lead mt-5 max-w-[36rem] text-stone">{t.lead}</p>
        </div>
        <ServiceExplorer t={t} art={t.items.map((item) => <ServiceArt key={item.id} id={item.id} />)} />
      </div>
    </section>
  );
}
