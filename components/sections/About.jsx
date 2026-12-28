import Image from 'next/image'
import face from '@/public/face.png'
import { aboutContent } from '@/content/site'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20">
      <div className="section-container">
        <SectionHeading id="about-title" number="01">
          About me
        </SectionHeading>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div>
            <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              {aboutContent.paragraphs[0]}
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              {aboutContent.paragraphs[1]}
            </p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                  {aboutContent.focus}
                </dd>
              </div>
              <div className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Languages
                </dt>
                <dd className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                  {aboutContent.languages}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex justify-center">
            <div className="blob relative h-60 w-60 overflow-hidden bg-red-100 dark:bg-red-950 sm:h-72 sm:w-72">
              <Image
                src={face}
                alt="Portrait of Nuria Antón"
                fill
                sizes="(min-width: 640px) 288px, 240px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
