const roleHighlights = [
  "Lead technical and functional projects that have contributed to the company's revenue growth.",
  'Build and maintain backend services with C# / .NET and SQL, using AWS, Azure DevOps and CI/CD pipelines.',
  'Use GitHub Copilot and Codex to accelerate implementation, refactoring and testing, reviewing all generated code before merge.',
  'Collaborate with cross-functional teams in Agile/Scrum, combining technical delivery with teamwork and problem solving.',
]

const roleTech = ['C# / .NET', 'SQL', 'AWS', 'Azure DevOps', 'CI/CD', 'Scrum']

const education = [
  {
    title: 'Software Engineering Degree',
    institution: 'Universitat Politècnica de Catalunya (UPC)',
    period: '2017–2023',
    note: 'Highest mark in Final Degree Project (TFG)',
  },
  {
    title: 'The Complete 2023 Web Development Bootcamp',
    institution: 'Udemy',
    period: '2023',
  },
  {
    title: 'ASP.NET Core 8 Web API: Clean Architecture + Azure services',
    institution: 'Udemy',
    period: '2025',
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <h2 id="experience-title" className="section-heading">
          <span className="text-red-400 dark:text-red-500">02.</span>
          Experience &amp; Education
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <article className="card p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Backend Developer</h3>
                <p className="mt-1 text-sm font-semibold text-red-700 dark:text-red-400">
                  Vueling Airlines · Barcelona
                </p>
              </div>
              <span className="chip">May 2023 — Present</span>
            </div>

            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
              I work in the Agencies and Groups department, building backend solutions and leading technical
              and functional projects in an Agile environment.
            </p>

            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {roleHighlights.map((highlight) => (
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
              {roleTech.map((tech) => (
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
