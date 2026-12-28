'use client'

import { useEffect, useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

export function MobileMenu({ navItems, cvHref }) {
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
    <>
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

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-t border-red-900/10 bg-[#ffecde]/95 backdrop-blur-md md:hidden dark:border-white/10 dark:bg-gray-950/95"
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
              href={cvHref}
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
    </>
  )
}
