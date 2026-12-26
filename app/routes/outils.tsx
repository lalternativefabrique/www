import { createFileRoute } from '@tanstack/react-router'
import { AppIcone } from '@/components/AppIcone'
import { demos } from '@/components/demos'
import { ancreApplication, applications, type Application } from '@/content/catalogue'
import { ORGANIZATION, SITE_URL, jsonLd, seo } from '@/lib/seo'
import { LienSection } from '@/components/LienSection'

const outilsSeo = seo({
  title: "Les applications — L'Alternative Fabrique",
  description:
    "Les applications de L'Alternative Fabrique : Epingl, Messag, Buul et Epingl Agents.",
  path: '/outils',
})

const publiees = applications.filter((application) => application.url)

export const Route = createFileRoute('/outils')({
  component: OutilsPage,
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
  if (application.statut === 'Disponible') return `Ouvrir ${application.name}`
  if (application.statut === 'Bêta') return 'Essayer la bêta'
  if (application.statut === 'Disponible sur invitation') return `Aller sur ${application.name}`
  return null
}

function OutilsPage() {
  return (
    <div>
      <section className="border-b-2 border-text">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28">
          <h1 className="display-xl">Les applications</h1>
          <p className="chapeau mt-8 max-w-2xl">
            Epingl, Messag et Buul, puis Epingl Agents pour les entreprises.
          </p>
        </div>
      </section>

      {applications.map((application, i) => {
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
                    {String(i + 1).padStart(2, '0')} — {application.statut}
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
                      <dt className="label shrink-0 opacity-60">Pour</dt>
                      <dd className="opacity-90">{application.pour}</dd>
                    </div>
                    {application.prix ? (
                      <div className="flex gap-3">
                        <dt className="label shrink-0 opacity-60">Prix</dt>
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
                    <p className="label mt-10 opacity-60">
                      Pas encore ouverte
                    </p>
                  )}
                </div>
              </div>
              {Demo ? (
                <div data-demo className="mx-auto mt-14 max-w-5xl sm:mt-20">
                  <Demo locale="fr" />
                </div>
              ) : null}
            </div>
          </section>
        )
      })}
    </div>
  )
}
