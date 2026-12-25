import type { Dictionary } from "@/content";

export function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section id="process" className="shell section-y">
      <h2 className="type-title max-w-[15em]">{t.title}</h2>
      <ol className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {t.steps.map((step, i) => (
          <li key={step.name} className="grid grid-cols-[2.5rem_1fr] lg:block">
            <span aria-hidden="true" className="type-title tabular-nums text-firuz-deep">
              {i + 1}
            </span>
            <div className="lg:mt-3">
              <h3 className="type-heading">{step.name}</h3>
              <p className="mt-1 max-w-[30ch] text-stone">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
