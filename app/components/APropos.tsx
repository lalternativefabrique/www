import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { LienSection } from '@/components/LienSection'
import type { Locale } from '@/lib/i18n'

const liste = 'mt-4 list-disc space-y-3 pl-5 marker:text-accent-primary'

const github = (
  <a href="https://github.com/lalternativefabrique" className="font-semibold underline decoration-2 underline-offset-4">GitHub</a>
)

type Section = { id: string; titre: string; contenu: ReactNode }

const textes: Record<
  Locale,
  { titre: string; chapeau: string; sections: Section[]; applications: string; ecrire: string; outils: '/outils' | '/en/outils'; contact: '/contact' | '/en/contact' }
> = {
  fr: {
    titre: 'À propos',
    chapeau:
      "L'Alternative Fabrique conçoit et construit les outils numériques du quotidien, ainsi que les infrastructures et les composants techniques nécessaires à leur fonctionnement.",
    sections: [
      {
        id: 'alternatives',
        titre: 'Construire des alternatives souveraines',
        contenu: (
          <>
            <p>
              La messagerie, la recherche, la gestion documentaire et l'intelligence artificielle occupent désormais une place essentielle dans nos vies personnelles et professionnelles.
            </p>
            <p>
              Notre ambition est de développer des alternatives indépendantes, capables de répondre à ces usages sans dépendre systématiquement des grands acteurs étrangers.
            </p>
          </>
        ),
      },
      {
        id: 'applications',
        titre: "Un écosystème d'applications",
        contenu: (
          <>
            <p>Les premières applications de la Fabrique répondent à trois besoins :</p>
            <ul className={liste}>
              <li>
                <strong>Epingl</strong> : réunir ses outils de travail, ses connaissances et son assistant intelligent dans un même environnement.
              </li>
              <li>
                <strong>Messag</strong> : communiquer, organiser ses rendez-vous et gérer ses contacts.
              </li>
              <li>
                <strong>Buul</strong> : rechercher des informations, découvrir les commerces de proximité et les médias indépendants. Actuellement en développement.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: 'socle',
        titre: 'Un socle technique commun',
        contenu: (
          <>
            <p>
              Nous développons nos propres composants pour le déploiement, la supervision, l'intelligence artificielle, la recherche, l'édition de documents et la communication.
            </p>
            <p>
              Ces composants sont mutualisés entre nos applications afin de réduire les dépendances techniques, les coûts de développement et de maintenance.
            </p>
            <p>Une partie de ce travail est publiée sur {github}.</p>
          </>
        ),
      },
      {
        id: 'modele',
        titre: 'Notre modèle économique',
        contenu: (
          <p>
            La Fabrique commercialise ses applications sous forme d'abonnements. Leurs revenus participent au financement des infrastructures, de la maintenance et du développement de nouveaux services.
          </p>
        ),
      },
      {
        id: 'engagements',
        titre: 'Nos engagements',
        contenu: (
          <ul className={liste}>
            <li>Des données hébergées en France, chez Scaleway et OVHcloud.</li>
            <li>Aucune revente de données personnelles.</li>
            <li>Aucun modèle économique publicitaire.</li>
            <li>Des tarifs publics.</li>
            <li>Des composants techniques ouverts à l'examen.</li>
            <li>Des applications compatibles avec les outils existants.</li>
          </ul>
        ),
      },
    ],
    applications: 'Voir les applications',
    ecrire: 'Nous écrire',
    outils: '/outils',
    contact: '/contact',
  },
  en: {
    titre: 'About',
    chapeau:
      "L'Alternative Fabrique designs and builds everyday digital tools, along with the infrastructure and technical components they need to run.",
    sections: [
      {
        id: 'alternatives',
        titre: 'Building sovereign alternatives',
        contenu: (
          <>
            <p>
              Messaging, search, document management and artificial intelligence now hold an essential place in our personal and professional lives.
            </p>
            <p>
              Our ambition is to develop independent alternatives that meet these needs without systematically depending on large foreign companies.
            </p>
          </>
        ),
      },
      {
        id: 'applications',
        titre: 'An ecosystem of applications',
        contenu: (
          <>
            <p>The first applications of the Fabrique meet three needs:</p>
            <ul className={liste}>
              <li>
                <strong>Epingl</strong>: bring your work tools, your knowledge and your intelligent assistant together in one environment.
              </li>
              <li>
                <strong>Messag</strong>: communicate, organise your appointments and manage your contacts.
              </li>
              <li>
                <strong>Buul</strong>: search for information, discover local shops and independent media. Currently in development.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: 'foundation',
        titre: 'A shared technical foundation',
        contenu: (
          <>
            <p>
              We develop our own components for deployment, monitoring, artificial intelligence, search, document editing and communication.
            </p>
            <p>
              These components are shared across our applications to reduce technical dependencies and the costs of development and maintenance.
            </p>
            <p>Part of this work is published on {github}.</p>
          </>
        ),
      },
      {
        id: 'model',
        titre: 'Our business model',
        contenu: (
          <p>
            The Fabrique sells its applications as subscriptions. The revenue helps fund infrastructure, maintenance and the development of new services.
          </p>
        ),
      },
      {
        id: 'commitments',
        titre: 'Our commitments',
        contenu: (
          <ul className={liste}>
            <li>Data hosted in France, with Scaleway and OVHcloud.</li>
            <li>No resale of personal data.</li>
            <li>No advertising business model.</li>
            <li>Public prices.</li>
            <li>Technical components open to examination.</li>
            <li>Applications compatible with existing tools.</li>
          </ul>
        ),
      },
    ],
    applications: 'See the applications',
    ecrire: 'Write to us',
    outils: '/en/outils',
    contact: '/en/contact',
  },
}

export function APropos({ locale }: { locale: Locale }) {
  const t = textes[locale]
  return (
    <div>
      <section className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-20">
        <h1 className="display-xl">{t.titre}</h1>
        <p className="chapeau mt-6 max-w-3xl">{t.chapeau}</p>
      </section>

      {t.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-6 border-t border-text/20">
          <div className="mx-auto grid w-full max-w-7xl items-start gap-6 px-6 py-12 sm:py-16 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <h2 className="display-lg">
              {section.titre}
              <LienSection ancre={section.id} />
            </h2>
            <div className="prose-editorial">{section.contenu}</div>
          </div>
        </section>
      ))}

      <section className="bg-warm">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-4 px-6 py-12">
          <Link
            to={t.outils}
            className="inline-flex min-h-12 items-center bg-accent-secondary px-6 font-semibold text-bg hover:bg-text"
          >
            {t.applications}
          </Link>
          <Link
            to={t.contact}
            className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-8"
          >
            {t.ecrire}
          </Link>
        </div>
      </section>
    </div>
  )
}
