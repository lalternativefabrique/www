import { createFileRoute } from '@tanstack/react-router'
import { APropos } from '@/components/APropos'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/en/a-propos')({
  component: () => <APropos locale="en" />,
  head: () =>
    seo({
      title: "About — L'Alternative Fabrique",
      description:
        "L'Alternative Fabrique designs and builds everyday digital tools, along with the technical components they need to run.",
      path: '/en/a-propos',
      locale: 'en',
      alternate: { fr: '/a-propos', en: '/en/a-propos' },
    }),
})
