import { Link } from '@tanstack/react-router'
import { Logo } from '@/components/Logo'
import { chrome, useLocale } from '@/lib/i18n'

export function Header() {
  const locale = useLocale()
  const t = chrome[locale]

  return (
    <header className="border-b border-text/20">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-5 sm:py-6">
        <Link
          to={locale === 'en' ? '/en' : '/'}
          className="shrink-0 transition-opacity hover:opacity-70"
          aria-label={t.home}
        >
          {/* Smaller on mobile so the nav keeps its room on a narrow bar. */}
          <Logo size={64} className="h-auto w-14 sm:w-[68px]" />
        </Link>
        <nav
          aria-label={t.mainNav}
          className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 sm:gap-x-7"
        >
          {t.nav.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={link.hash}
              activeOptions={{ includeHash: Boolean(link.hash) }}
              className="label text-text/80 transition-colors hover:text-accent-primary"
              activeProps={{ className: 'label text-accent-primary' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to={t.action.to}
            hash={t.action.hash}
            className="label border-2 border-accent-primary bg-accent-primary px-3 py-2 text-bg transition-colors hover:bg-transparent hover:text-accent-primary"
          >
            {t.action.label}
          </Link>
          <Link
            to={t.switchPath}
            className="label border-2 border-text/30 px-2 py-1 text-text/70 transition-colors hover:border-accent-primary hover:text-accent-primary"
          >
            {t.switchTo}
          </Link>
        </nav>
      </div>
    </header>
  )
}
