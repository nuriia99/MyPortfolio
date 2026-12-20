'use client'

import { useCallback, useState } from 'react'
import { featuredProjects, otherProjects } from '../data/projects'
import { Carousel } from './Carousel'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const openGallery = useCallback(() => setGalleryOpen(true), [])
  const closeGallery = useCallback(() => setGalleryOpen(false), [])

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <h2 id="projects-title" className="section-heading">
          <span className="text-red-400 dark:text-red-500">04.</span>
          Projects
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
          A mix of backend .NET projects and full-stack work. Every card links to its source code — and to a
          live demo where one is available.
        </p>

        <div className="mt-8 space-y-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured onSeeGallery={openGallery} />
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

      {galleryOpen ? <Carousel onClose={closeGallery} /> : null}
    </section>
  )
}
