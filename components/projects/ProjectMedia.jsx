import Image from 'next/image'

const coverImageClass = 'object-cover object-center transition duration-500 group-hover:scale-[1.03]'

export function ProjectMedia({ project, featured }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        quality={90}
        sizes={featured ? '(min-width: 1280px) 455px, 100vw' : '(min-width: 768px) 50vw, 100vw'}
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
