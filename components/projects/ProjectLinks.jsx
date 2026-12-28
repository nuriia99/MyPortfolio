import {
  AiFillGithub,
  AiOutlineExport,
  AiOutlineFileText,
  AiOutlinePlayCircle,
} from 'react-icons/ai'
import { ProjectGallery } from '@/components/projects/ProjectGallery'

const linkClass =
  'inline-flex items-center gap-2 text-sm font-semibold text-red-700 transition hover:text-red-900 dark:text-red-400 dark:hover:text-red-300'

export function ProjectLinks({ project, featured, gallerySlides }) {
  const { links } = project

  return (
    <div className={`mt-auto ${featured ? 'pt-3' : 'pt-6'}`}>
      <div
        className={`flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-red-900/10 dark:border-white/10 ${
          featured ? 'pt-3' : 'pt-4'
        }`}
      >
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
        {project.gallery && gallerySlides ? (
          <ProjectGallery slides={gallerySlides} className={linkClass} />
        ) : null}
      </div>
    </div>
  )
}
