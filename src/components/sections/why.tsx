import { StatusDot } from "@/components/brand/status-dot";
import type { Dictionary } from "@/content";
import { ProofLine } from "./proof-line";

export function Why({ t }: { t: Dictionary["why"] }) {
  return (
    <section id="why" className="on-dark">
      <div className="bg-oud text-plaster">
        <div className="why-grid shell section-y">
          <h2 className="type-title max-w-[13em]">{t.title}</h2>
          <ProofLine t={t.demo} />
          <ul className="why-points type-lead type-strong">
            {t.points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <StatusDot size={16} state="verified" className="text-firuz-bright" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
