import { skillGroups } from '@/content/skills'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <SectionHeading id="skills-title" number="03">
          Skills
        </SectionHeading>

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
      </div>
    </section>
  )
}
