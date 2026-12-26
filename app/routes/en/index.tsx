import { createFileRoute } from '@tanstack/react-router'
import { Accueil } from '@/components/Accueil'
import { seo } from '@/lib/seo'

const homeSeo = seo({
  title: "L'Alternative Fabrique — The sovereign digital workshop",
  description:
    "Everyday digital tools: Epingl, the digital workspace, Messag, the mail, and soon Buul, local search. Designed and hosted in France.",
  path: '/en',
  locale: 'en',
  alternate: { fr: '/', en: '/en' },
})

export const Route = createFileRoute('/en/')({
  component: () => <Accueil locale="en" />,
  head: () => homeSeo,
})
