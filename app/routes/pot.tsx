import { createFileRoute } from '@tanstack/react-router'
import { Participation } from '@/components/Participation'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/pot')({
  component: PotPage,
  head: () =>
    seo({
      title: "Soutenir — L'Alternative Fabrique",
      description:
        "Soutenir L'Alternative Fabrique par une contribution directe, à partir de 1 €, en une seule fois.",
      path: '/pot',
    }),
})

function PotPage() {
  return (
    <div>
      <section className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-20">
        <h1 className="display-xl">Soutenir la Fabrique</h1>
        <p className="chapeau mt-6 max-w-2xl">
          Chacun peut contribuer directement au développement de nos applications. C'est un paiement unique, à partir de 1 €.
        </p>
      </section>

      <section id="participer" className="scroll-mt-6 bg-accent-secondary text-bg">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-20">
          <Participation />
        </div>
      </section>
    </div>
  )
}
