import { createFileRoute } from '@tanstack/react-router'
import { Participation } from '@/components/Participation'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/en/pot')({
  component: PotPageEn,
  head: () =>
    seo({
      title: "Support us — L'Alternative Fabrique",
      description:
        "Support L'Alternative Fabrique with a direct contribution, from €1, as a one-off payment.",
      path: '/en/pot',
      locale: 'en',
      alternate: { fr: '/pot', en: '/en/pot' },
    }),
})

function PotPageEn() {
  return (
    <div>
      <section className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-20">
        <h1 className="display-xl">Support the workshop</h1>
        <p className="chapeau mt-6 max-w-2xl">
          Anyone can contribute directly to the development of our applications. It is a one-off payment, from €1.
        </p>
      </section>

      <section id="chip-in" className="scroll-mt-6 bg-accent-secondary text-bg">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-20">
          <Participation />
        </div>
      </section>
    </div>
  )
}
