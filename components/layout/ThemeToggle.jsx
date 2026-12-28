'use client'

import { BsFillMoonStarsFill, BsFillSunFill } from 'react-icons/bs'
import { THEME_STORAGE_KEY } from '@/lib/theme'

export function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement
    const isDark = root.classList.toggle('dark')
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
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
