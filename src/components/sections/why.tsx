import { TeethEdge } from "@/components/brand/teeth-edge";
import type { Dictionary } from "@/content";
import { ProofLine } from "./proof-line";

export function Why({ t }: { t: Dictionary["why"] }) {
  return (
    <section id="why" className="on-dark bg-chalk">
      <TeethEdge className="text-oud" />
      <div className="bg-oud text-plaster">
        <div className="why-grid shell py-[clamp(4rem,7vw,6.5rem)]">
          <div className="why-intro">
            <h2 className="type-title max-w-[13em]">{t.title}</h2>
            <p className="type-lead max-w-[34rem] text-sand">{t.lead}</p>
          </div>
          <ProofLine t={t} />
        </div>
      </div>
    </section>
  );
}
