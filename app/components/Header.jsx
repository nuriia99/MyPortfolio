'use client'

import { useEffect, useState } from 'react'
import { BsFillMoonStarsFill, BsFillSunFill } from 'react-icons/bs'
import { HiMenu, HiX } from 'react-icons/hi'

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function ThemeToggleButton() {
  const toggleTheme = () => {
    const root = document.documentElement
    const isDark = root.classList.toggle('dark')
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
      // Storage can be unavailable in private browsing contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle light / dark theme"
      className="grid h-10 w-10 place-items-center rounded-full border border-red-900/10 bg-white/60 text-lg text-red-800 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10"
    >
      <BsFillSunFill className="hidden dark:block" aria-hidden="true" />
      <BsFillMoonStarsFill className="block dark:hidden" aria-hidden="true" />
    </button>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-red-900/10 bg-[#ffecde]/85 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-gray-950/80">
      <div className="section-container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="font-mono text-lg font-bold text-red-700 dark:text-red-400"
          aria-label="Nuria Antón — back to top"
        >
          {'{dev-nuriia99}'}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
            >
              {item.label}
            </a>
          ))}
          <ThemeToggleButton />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggleButton />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-red-900/10 bg-white/60 text-xl text-red-800 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-red-300 dark:hover:bg-white/10"
          >
            {menuOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-red-900/10 bg-[#ffecde]/95 md:hidden dark:border-white/10 dark:bg-gray-950/95"
        >
          <div className="section-container flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-red-700/5 hover:text-red-700 dark:text-zinc-200 dark:hover:bg-white/5 dark:hover:text-red-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-700/5 dark:text-red-400 dark:hover:bg-white/5"
            >
              View CV
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
