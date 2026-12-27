import Image from 'next/image'
import {
  AiFillGithub,
  AiOutlineExport,
  AiOutlineFileText,
  AiOutlinePlayCircle,
} from 'react-icons/ai'
import { MdOutlineFindInPage } from 'react-icons/md'

const linkClass =
  'inline-flex items-center gap-2 text-sm font-semibold text-red-700 transition hover:text-red-900 dark:text-red-400 dark:hover:text-red-300'

const coverImageClass = 'object-cover object-center transition duration-500 group-hover:scale-[1.03]'

function ProjectVisual({ project, featured }) {
  if (project.image) {
    if (project.imagePortrait) {
      return (
        <>
          <Image
            src={project.imagePortrait}
            alt={project.imageAlt}
            fill
            quality={90}
            sizes="(min-width: 1024px) 455px, 1px"
            className={`hidden lg:block ${coverImageClass}`}
          />
          <Image
            src={project.image}
            alt=""
            aria-hidden="true"
            fill
            quality={90}
            sizes="(min-width: 1024px) 1px, 100vw"
            className={`lg:hidden ${coverImageClass}`}
          />
        </>
      )
    }

    return (
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        quality={90}
        sizes={featured ? '(min-width: 1024px) 45vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
        className={coverImageClass}
      />
    )
  }

  return (
    <div
      className={`absolute inset-0 flex flex-col justify-center bg-gradient-to-br ${project.gradient} p-6 text-white`}
    >
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
        {project.visual.kicker}
      </span>
      <p className="mt-3 text-2xl font-bold tracking-tight">{project.visual.headline}</p>
      <p className="mt-2 max-w-md text-sm leading-6 text-white/80">{project.visual.description}</p>
    </div>
  )
}

export function ProjectCard({ project, featured = false, onSeeGallery }) {
  const { links } = project
  const mediaSizeClass = featured
    ? project.imagePortrait
      ? `${project.landscapeAspectClass} lg:min-h-full`
      : 'min-h-64 lg:min-h-full'
    : 'h-44'

  return (
    <article
      className={`card group overflow-hidden ${
        featured ? 'grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]' : 'flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${mediaSizeClass}`}>
        <ProjectVisual project={project} featured={featured} />
        {!featured ? (
          <span className="chip absolute left-4 top-4 z-10 border-white/30 bg-white/90 text-[11px] font-semibold text-zinc-800 shadow-sm backdrop-blur dark:border-white/20 dark:bg-gray-950/80 dark:text-zinc-100">
            {project.category}
          </span>
        ) : null}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-6 sm:p-8' : 'p-5'}`}>
        {featured ? (
          <span className="chip mb-3 w-fit text-[11px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-300">
            {project.category}
          </span>
        ) : null}
        <h3
          className={`font-bold text-zinc-900 dark:text-white ${
            featured ? 'text-xl sm:text-2xl' : 'text-lg'
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-3 text-zinc-600 dark:text-zinc-300 ${
            featured ? 'text-sm leading-7' : 'text-sm leading-6'
          }`}
        >
          {project.description}
        </p>

        {featured && project.flow?.length > 0 ? (
          <ol
            aria-label={`${project.title} request flow`}
            className="mt-5 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 font-mono text-[10px] font-semibold text-zinc-700 dark:text-zinc-200"
          >
            {project.flow.map((step, index) => (
              <li key={step} className="flex items-center gap-1.5">
                <span className="rounded-md border border-red-900/10 bg-white/70 px-2 py-0.5 dark:border-white/10 dark:bg-white/5">
                  {step}
                </span>
                {index < project.flow.length - 1 ? (
                  <span aria-hidden="true" className="text-red-600 dark:text-red-400">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}

        {featured && project.highlights?.length > 0 ? (
          <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600 dark:bg-red-400"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
          {project.tech.map((tech) => (
            <li key={tech} className="chip text-[11px]">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-red-900/10 pt-4 dark:border-white/10">
            {links?.code ? (
              <a href={links.code} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <AiFillGithub className="text-lg" aria-hidden="true" />
                Code
              </a>
            ) : null}
            {links?.demo ? (
              <a href={links.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Live demo
                <AiOutlineExport aria-hidden="true" />
              </a>
            ) : null}
            {links?.docs ? (
              <a href={links.docs} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <AiOutlineFileText className="text-lg" aria-hidden="true" />
                Documentation
              </a>
            ) : null}
            {links?.video ? (
              <a href={links.video} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <AiOutlinePlayCircle className="text-lg" aria-hidden="true" />
                Video
              </a>
            ) : null}
            {project.gallery && onSeeGallery ? (
              <button type="button" onClick={onSeeGallery} className={linkClass}>
                Gallery
                <MdOutlineFindInPage aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
