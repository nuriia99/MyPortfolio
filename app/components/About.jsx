import Image from 'next/image'
import face from '../../public/face.png'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20">
      <div className="section-container">
        <h2 id="about-title" className="section-heading">
          <span className="text-red-400 dark:text-red-500">01.</span>
          About me
        </h2>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div>
            <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              Hi, I&apos;m Nuria — a Backend Developer based in Barcelona. I studied Software Engineering at UPC
              and since 2023 I&apos;ve been working at Vueling Airlines, where I lead technical and functional
              projects that contribute to the company&apos;s revenue growth.
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
              I enjoy building reliable backend services with C# / .NET, well-defined architecture and
              automated tests. My Final Degree Project — a multiplatform healthcare web app for primary care
              centres — was awarded the highest mark.
            </p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                  Backend · C# / .NET · Applied AI
                </dd>
              </div>
              <div className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Languages
                </dt>
                <dd className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                  Spanish (native) · Catalan (native) · English (B2)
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
