import { AiFillGithub, AiFillLinkedin, AiOutlineFilePdf } from 'react-icons/ai'

const highlights = [
  '3+ years at Vueling Airlines',
  'Applied AI · LLM + RAG',
  'Software Engineering · UPC',
  'Highest mark in TFG',
  'Barcelona, Spain',
]

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="section-container pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24">
      <div className="max-w-4xl">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-red-700 dark:text-red-400">
          Hi, I&apos;m
        </p>
        <h1
          id="hero-title"
          className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white min-[480px]:text-5xl lg:text-6xl"
        >
          Nuria Antón{' '}
          <span className="wave" aria-hidden="true">
            👋
          </span>
        </h1>
        <p className="mt-4 text-xl font-semibold text-red-700 dark:text-red-400 sm:text-2xl">
          Backend Developer · C# / .NET
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-300 sm:text-lg">
          I build reliable backend services with C# / .NET at Vueling Airlines, where I&apos;ve worked for
          3+ years. Based in Barcelona and focused on clean architecture, testing and cloud-native systems.
          My skills also include applied AI (LLM integration, RAG and automated evals) and AI-assisted
          development with GitHub Copilot, Codex and OpenCode.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Highlights">
          {highlights.map((highlight) => (
            <li key={highlight} className="chip">
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">
            <AiOutlineFilePdf className="text-lg" aria-hidden="true" />
            View CV
          </a>
          <a href="#contact" className="btn-secondary">
            Get in touch
          </a>
          <div className="ml-1 flex items-center gap-1 sm:ml-3">
            <a
              href="https://www.linkedin.com/in/nuria-anton/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nuria Antón on LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full text-xl text-zinc-600 transition hover:bg-red-700/10 hover:text-red-700 dark:text-zinc-300 dark:hover:bg-red-400/10 dark:hover:text-red-300"
            >
              <AiFillLinkedin aria-hidden="true" />
            </a>
            <a
              href="https://github.com/nuriia99"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nuria Antón on GitHub"
              className="grid h-11 w-11 place-items-center rounded-full text-xl text-zinc-600 transition hover:bg-red-700/10 hover:text-red-700 dark:text-zinc-300 dark:hover:bg-red-400/10 dark:hover:text-red-300"
            >
              <AiFillGithub aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
