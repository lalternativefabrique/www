import { createFileRoute } from '@tanstack/react-router'
import { Accueil } from '@/components/Accueil'
import { ORGANIZATION, SITE_URL, jsonLd, seo } from '@/lib/seo'

const homeSeo = seo({
  title: "L'Alternative Fabrique — La fabrique numérique souveraine",
  description:
    "Les outils numériques du quotidien : Epingl, l'espace de travail numérique, Messag, la messagerie, et bientôt Buul, la recherche locale. Conçus et hébergés en France.",
  path: '/',
})

export const Route = createFileRoute('/')({
  component: () => <Accueil locale="fr" />,
  head: () => ({
    ...homeSeo,
    meta: [
      ...homeSeo.meta,
      jsonLd({
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION,
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "L'Alternative Fabrique",
            inLanguage: 'fr-FR',
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ],
      }),
    ],
  }),
})
