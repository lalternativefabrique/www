import { createFileRoute } from '@tanstack/react-router'
import { APropos } from '@/components/APropos'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/a-propos')({
  component: () => <APropos locale="fr" />,
  head: () =>
    seo({
      title: "À propos — L'Alternative Fabrique",
      description:
        "L'Alternative Fabrique conçoit et construit les outils numériques du quotidien, ainsi que les composants techniques nécessaires à leur fonctionnement.",
      path: '/a-propos',
    }),
})
