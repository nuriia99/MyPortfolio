import { featuredProjects, otherProjects, projectsIntro } from '@/content/projects'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <SectionHeading id="projects-title" number="04">
          Projects
        </SectionHeading>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
          {projectsIntro}
        </p>

        <div className="mt-8 space-y-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
        </div>

        <div className="mt-14 flex items-center gap-4">
          <h3 className="shrink-0 text-lg font-bold text-zinc-900 dark:text-white">More projects</h3>
          <div className="h-px flex-1 bg-red-900/10 dark:bg-white/10" aria-hidden="true" />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
