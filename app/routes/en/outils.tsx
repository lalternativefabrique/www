import { createFileRoute } from '@tanstack/react-router'
import { AppIcone } from '@/components/AppIcone'
import { ancreApplication } from '@/content/catalogue'
import { demos } from '@/components/demos'
import type { Application } from '@/content/catalogue'
import { applicationsEn, statutEn } from '@/content/catalogue.en'
import { ORGANIZATION, SITE_URL, jsonLd, seo } from '@/lib/seo'
import { LienSection } from '@/components/LienSection'

const outilsSeo = seo({
  title: "The applications — L'Alternative Fabrique",
  description:
    "The applications of L'Alternative Fabrique: Epingl, Messag, Buul and Epingl Agents.",
  path: '/en/outils',
  locale: 'en',
  alternate: { fr: '/outils', en: '/en/outils' },
})

const publiees = applicationsEn.filter((application) => application.url)

export const Route = createFileRoute('/en/outils')({
  component: OutilsPageEn,
  head: () => ({
    ...outilsSeo,
    meta: [
      ...outilsSeo.meta,
      jsonLd({
        '@context': 'https://schema.org',
        '@graph': [
          {
            ...ORGANIZATION,
            sameAs: publiees.map((application) => application.url),
          },
          ...publiees.map((application) => ({
            '@type': 'SoftwareApplication',
            '@id': `${application.url}/#software`,
            name: application.name,
            url: application.url,
            applicationCategory: 'BusinessApplication',
            description: application.detail,
            audience: { '@type': 'Audience', audienceType: application.pour },
            publisher: { '@id': `${SITE_URL}/#organization` },
          })),
        ],
      }),
    ],
  }),
})

const accentClass: Record<Application['accent'], string> = {
  primary: 'bg-bg text-text border-b-4 border-accent-primary',
  secondary: 'bg-accent-secondary text-bg border-b-2 border-text',
  warm: 'bg-warm text-text border-b-2 border-text',
  paper: 'bg-bg text-text border-b-2 border-text',
}

function action(application: Application) {
  if (application.statut === 'Disponible') return `Open ${application.name}`
  if (application.statut === 'Bêta') return 'Try the beta'
  if (application.statut === 'Disponible sur invitation') return `Go to ${application.name}`
  return null
}

function OutilsPageEn() {
  return (
    <div>
      <section className="border-b-2 border-text">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28">
          <h1 className="display-xl">The applications</h1>
          <p className="chapeau mt-8 max-w-2xl">
            Epingl, Messag and Buul, then Epingl Agents for businesses.
          </p>
        </div>
      </section>

      {applicationsEn.map((application, i) => {
        const libelle = action(application)
        const Demo = demos[application.name]
        return (
          <section
            key={application.name}
            id={ancreApplication(application.name)}
            className={`scroll-mt-6 ${accentClass[application.accent]}`}
          >
            <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28">
              <div className="grid gap-10 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <p className="label opacity-70">
                    {String(i + 1).padStart(2, '0')} —{' '}
                    {statutEn[application.statut]}
                  </p>
                  <div className="mt-6 flex items-center gap-5">
                    <AppIcone application={application} size="lg" />
                    <h2 className="display-card">{application.name}<LienSection ancre={ancreApplication(application.name)} /></h2>
                  </div>
                </div>

                <div className="flex flex-col justify-end sm:col-span-7">
                  <p className="chapeau">{application.tagline}</p>
                  <p className="mt-6 text-base opacity-80">
                    {application.detail}
                  </p>

                  <dl className="mt-8 space-y-2 text-sm">
                    <div className="flex gap-3">
                      <dt className="label shrink-0 opacity-60">For</dt>
                      <dd className="opacity-90">{application.pour}</dd>
                    </div>
                    {application.prix ? (
                      <div className="flex gap-3">
                        <dt className="label shrink-0 opacity-60">Price</dt>
                        <dd className="opacity-90">{application.prix}</dd>
                      </div>
                    ) : null}
                  </dl>

                  {application.url && libelle ? (
                    <a
                      href={application.url}
                      className="label mt-10 inline-flex w-fit items-center gap-3 border-2 border-current px-6 py-3 hover:opacity-70"
                    >
                      {libelle} <span aria-hidden>→</span>
                    </a>
                  ) : (
                    <p className="label mt-10 opacity-60">Not open yet</p>
                  )}
                </div>
              </div>
              {Demo ? (
                <div data-demo className="mx-auto mt-14 max-w-5xl sm:mt-20">
                  <Demo locale="en" />
                </div>
              ) : null}
            </div>
          </section>
        )
      })}
    </div>
  )
}
