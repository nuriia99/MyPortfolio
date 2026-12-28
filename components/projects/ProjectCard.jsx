import { tfgGallerySlides } from '@/content/projects'
import { ProjectLinks } from '@/components/projects/ProjectLinks'
import { ProjectMedia } from '@/components/projects/ProjectMedia'

export function ProjectCard({ project, featured = false }) {
  const mediaSizeClass = featured
    ? project.imageAspectClass
      ? `${project.imageAspectClass} xl:min-h-full`
      : 'min-h-64 xl:min-h-full'
    : 'h-44'

  return (
    <article
      className={`card group overflow-hidden ${
        featured ? 'grid xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]' : 'flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${mediaSizeClass}`}>
        <ProjectMedia project={project} featured={featured} />
        {!featured ? (
          <span className="chip absolute left-4 top-4 z-10 border-white/30 bg-white/90 text-[11px] font-semibold text-zinc-800 shadow-sm backdrop-blur dark:border-white/20 dark:bg-gray-950/80 dark:text-zinc-100">
            {project.category}
          </span>
        ) : null}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-4' : 'p-5'}`}>
        {featured ? (
          <span className="chip mb-2 w-fit px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-300">
            {project.category}
          </span>
        ) : null}
        <h3
          className={`font-bold text-zinc-900 dark:text-white ${
            featured ? 'text-lg leading-snug sm:text-xl' : 'text-lg'
          }`}
        >
          {project.title}
        </h3>
        <p
          className={
            featured
              ? 'mt-1.5 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300'
              : 'mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300'
          }
        >
          {project.description}
        </p>

        <ul
          className={`flex flex-wrap ${featured ? 'mt-3 gap-1.5' : 'mt-5 gap-2'}`}
          aria-label={`Technologies used in ${project.title}`}
        >
          {project.tech.map((tech) => (
            <li
              key={tech}
              className={`chip ${featured ? 'px-2 py-0.5 text-[10px]' : 'text-[11px]'}`}
            >
              {tech}
            </li>
          ))}
        </ul>

        <ProjectLinks
          project={project}
          featured={featured}
          gallerySlides={project.gallery ? tfgGallerySlides : null}
        />
      </div>
    </article>
  )
}
