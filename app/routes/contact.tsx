import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
  head: () =>
    seo({
      title: "Contact — L'Alternative Fabrique",
      description:
        "Écrire à L'Alternative Fabrique : contact@lalter.org.",
      path: '/contact',
    }),
})

const CONTACT = 'contact@lalter.org'

type Etat = 'repos' | 'ok'

function ContactPage() {
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [etat, setEtat] = useState<Etat>('repos')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const corps = `${message}\n\n—\n${nom}\n${email}`
    window.location.href = `mailto:${CONTACT}?subject=${encodeURIComponent(
      `[L'Alternative Fabrique] Message de ${nom}`,
    )}&body=${encodeURIComponent(corps)}`
    setEtat('ok')
  }

  const champ =
    'w-full border-2 border-text bg-bg px-4 py-3 text-base text-text placeholder:text-text/40 focus:outline-none focus:ring-2 focus:ring-accent-primary'

  return (
    <div>
      {/* Title block */}
      <section className="border-b-2 border-text">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28">
          <h1 className="display-xl">Contact</h1>
          <p className="chapeau mt-8 max-w-2xl">
            Une question, un produit à essayer, un problème à signaler : écrivez-nous. Nous lisons tout.
          </p>
        </div>
      </section>

      {/* Form */}
      <section>
        <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
          {etat === 'ok' ? (
            <div>
              <p className="font-heading text-4xl leading-tight text-accent-primary sm:text-5xl">
                Votre message est prêt.
              </p>
              <p className="chapeau mt-6 text-text/80">
                {`Votre logiciel de messagerie s'est ouvert avec le message pré-rempli. Il reste à l'envoyer — sans quoi il ne nous parviendra pas.`}
              </p>
            </div>
          ) : (
            <>
              <form onSubmit={onSubmit} className="space-y-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nom" className="label text-text/50">
                        Votre nom
                      </label>
                      <input
                        id="nom"
                        type="text"
                        required
                        value={nom}
                        onChange={(e) => setNom(e.target.value)}
                        className={`mt-3 ${champ}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="label text-text/50">
                        Votre email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="vous@exemple.fr"
                        className={`mt-3 ${champ}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="label text-text/50">
                      Votre message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={7}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Votre question, aussi précise que possible."
                      className={`mt-3 ${champ}`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <button
                      type="submit"
                      className="label border-2 border-text px-8 py-4 hover:bg-text hover:text-bg disabled:opacity-50"
                    >
                      Envoyer
                    </button>
                  </div>
              </form>

            </>
          )}
        </div>
      </section>
    </div>
  )
}
