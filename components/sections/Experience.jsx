import { education, experience } from '@/content/experience'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <SectionHeading id="experience-title" number="02">
          Experience &amp; Education
        </SectionHeading>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <article className="card p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{experience.role}</h3>
                <p className="mt-1 text-sm font-semibold text-red-700 dark:text-red-400">
                  {experience.company} · {experience.location}
                </p>
              </div>
              <span className="chip">{experience.period}</span>
            </div>

            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
              {experience.summary}
            </p>

            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used at Vueling Airlines">
              {experience.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </article>

          <div className="card p-6 sm:p-7">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Education
            </h3>
            <ul className="mt-4 space-y-5">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">{item.title}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {item.institution} · {item.period}
                  </p>
                  {item.note ? (
                    <p className="mt-1 text-sm font-medium text-red-700 dark:text-red-400">{item.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
