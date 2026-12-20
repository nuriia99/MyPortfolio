import { AiFillGithub, AiFillLinkedin, AiFillMail } from 'react-icons/ai'
import { BsPhoneFill } from 'react-icons/bs'

const contactLinks = [
  {
    label: 'Email',
    value: 'nurianton1999@gmail.com',
    href: 'mailto:nurianton1999@gmail.com',
    icon: AiFillMail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'Nuria Antón Calle',
    href: 'https://www.linkedin.com/in/nuria-anton/',
    icon: AiFillLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/nuriia99',
    href: 'https://github.com/nuriia99',
    icon: AiFillGithub,
    external: true,
  },
  {
    label: 'Phone',
    value: '+34 657 314 695',
    href: 'tel:+34657314695',
    icon: BsPhoneFill,
    external: false,
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-red-900/10 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="section-container">
        <h2 id="contact-title" className="section-heading">
          <span className="text-red-400 dark:text-red-500">05.</span>
          Contact
        </h2>

        <div className="mt-8 max-w-2xl">
          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8">
            Want to talk about backend engineering, .NET or a project? Reach out — I&apos;d be happy to hear
            from you.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
          {contactLinks.map(({ label, value, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card group flex h-full items-center gap-3 p-4 transition hover:-translate-y-1 hover:border-red-700/40 dark:hover:border-red-400/40"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-700/10 text-lg text-red-700 transition group-hover:bg-red-700 group-hover:text-white dark:bg-red-400/10 dark:text-red-300 dark:group-hover:bg-red-500 dark:group-hover:text-white">
                  <Icon aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {label}
                  </span>
                  <span className="mt-1 block break-words text-[13px] font-medium leading-5 text-zinc-800 dark:text-zinc-100">
                    {value}
                  </span>

                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
