import { navItems, site } from '@/content/site'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-red-900/10 bg-[#ffecde]/85 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-gray-950/80">
      <div className="section-container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="font-mono text-lg font-bold text-red-700 dark:text-red-400"
          aria-label={`${site.shortName} — back to top`}
        >
          {site.brand}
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
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <MobileMenu navItems={navItems} cvHref={site.cvHref} />
        </div>
      </div>
    </header>
  )
}
