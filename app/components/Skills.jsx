const skillGroups = [
  {
    title: 'Backend',
    skills: [
      'C# / .NET',
      'ASP.NET Core',
      'REST APIs',
      'Entity Framework Core',
      'Clean Architecture',
      'SOLID',
      'xUnit',
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      'AWS',
      'Azure DevOps',
      'Azure Container Apps',
      'Docker',
      'CI/CD',
      'GitHub Actions',
      'OpenTelemetry',
      'Git & GitHub',
    ],
  },
  {
    title: 'Databases',
    skills: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Frontend',
    skills: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Redux',
      'HTML',
      'CSS',
      'SASS',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
]

const softSkills = ['Fast learning', 'Adaptability', 'Problem solving', 'Teamwork']

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <h2 id="skills-title" className="section-heading">
          <span className="text-red-400 dark:text-red-500">03.</span>
          Skills
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.title} className="card p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="card mt-5 flex flex-col gap-3 p-6 sm:flex-row sm:items-center">
          <h3 className="shrink-0 text-sm font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
            Working style
          </h3>
          <ul className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <li key={skill} className="chip">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
