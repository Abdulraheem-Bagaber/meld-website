import { StatusDot } from "@/components/brand/status-dot";
import type { Dictionary } from "@/content";

/** One promise and the three reasons to believe it. */
export function Why({ t }: { t: Dictionary["why"] }) {
  return (
    <section id="why" className="on-dark bg-oud text-plaster">
      <div className="shell section-y grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-center">
        <h2 className="type-title max-w-[13em]">{t.title}</h2>
        <ul className="type-lead type-strong grid gap-4">
          {t.points.map((point) => (
            <li key={point} className="flex items-center gap-3">
              <StatusDot size={16} state="verified" className="text-firuz-bright" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
