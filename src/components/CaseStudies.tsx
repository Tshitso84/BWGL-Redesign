import { CASE_STUDIES } from '../data/catalog';

export function CaseStudies() {
  return (
    <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 flex flex-col gap-6">
      <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-slate-heading">
        Trusted Across South Africa
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
        {CASE_STUDIES.map((study) => (
          <article
            key={study.id}
            className="h-full p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-title text-base font-semibold text-slate-heading">
                  {study.name}
                </h3>
                <span className="font-label text-xs font-medium text-light-on-surface-variant shrink-0">
                  {study.sector}
                </span>
              </div>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                {study.quote}
              </p>
            </div>
            <p className="font-label text-xs font-semibold text-light-primary pt-3 border-t border-light-outline-variant/60 tabular-nums">
              {study.metric}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
