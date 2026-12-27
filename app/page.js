import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Reveal } from './components/Reveal'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nuria Antón Calle',
  url: 'https://dev-nuriia99.vercel.app',
  jobTitle: 'Backend Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'Vueling Airlines',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universitat Politècnica de Catalunya (UPC)',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Barcelona',
    addressCountry: 'ES',
  },
  sameAs: ['https://www.linkedin.com/in/nuria-anton/', 'https://github.com/nuriia99'],
  knowsAbout: [
    'C#',
    '.NET',
    'ASP.NET Core',
    'SQL',
    'AWS',
    'Azure DevOps',
    'CI/CD',
    'Applied AI',
    'LLM integration',
    'RAG',
    'Automated evals',
    'AI-assisted development',
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <main id="top" className="pt-16">
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <footer className="border-t border-red-900/10 py-8 dark:border-white/10">
        <div className="section-container flex flex-col items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Nuria Antón Calle. All rights reserved.</p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </>
  )
}
