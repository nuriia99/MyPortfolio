import { footerContent, site } from '@/content/site'

export function Footer() {
  return (
    <footer className="border-t border-red-900/10 py-8 dark:border-white/10">
      <div className="section-container flex flex-col items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>{footerContent.tagline}</p>
      </div>
    </footer>
  )
}
