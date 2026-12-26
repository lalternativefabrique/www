import { Link } from '@tanstack/react-router'
import { Logo } from '@/components/Logo'
import { chrome, useLocale } from '@/lib/i18n'

export function Footer() {
  const year = new Date().getFullYear()
  const locale = useLocale()
  const t = chrome[locale]
  return (
    <footer className="border-t border-text/20">
      <div className="mx-auto w-full max-w-7xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <Logo size={96} className="h-auto w-24" />
            <p className="mt-6 max-w-sm text-base text-text/70">
              {t.footerTagline}
            </p>
          </div>

          <div className="sm:col-span-3">
            <p className="label text-text/50">{t.navHeading}</p>
            <ul className="mt-4 space-y-2 text-base">
              {[...t.nav, ...t.more].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} hash={link.hash} className="hover:text-accent-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={t.action.to}
                  hash={t.action.hash}
                  className="hover:text-accent-primary"
                >
                  {t.action.label}
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-3">
            <p className="label text-text/50">{t.contactHeading}</p>
            <ul className="mt-4 space-y-2 text-base">
              <li>
                <a
                  href="mailto:contact@lalter.org"
                  className="hover:text-accent-primary"
                >
                  contact@lalter.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-text/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-text/60">№ 01 — {year}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {t.legal.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="label text-text/60 hover:text-accent-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label text-text/60">{t.motto}</p>
        </div>
      </div>
    </footer>
  )
}
