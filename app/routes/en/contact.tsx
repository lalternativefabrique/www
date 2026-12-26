import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/en/contact')({
  component: ContactPageEn,
  head: () =>
    seo({
      title: "Contact — L'Alternative Fabrique",
      description:
        "Write to L'Alternative Fabrique at contact@lalter.org.",
      path: '/en/contact',
      locale: 'en',
      alternate: { fr: '/contact', en: '/en/contact' },
    }),
})

const CONTACT = 'contact@lalter.org'

type Etat = 'repos' | 'ok'

function ContactPageEn() {
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [etat, setEtat] = useState<Etat>('repos')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const corps = `${message}\n\n—\n${nom}\n${email}`
    window.location.href = `mailto:${CONTACT}?subject=${encodeURIComponent(
      `[L'Alternative Fabrique] Message from ${nom}`,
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
            A question, a product to try, something to report: write to us. We read everything.
          </p>
        </div>
      </section>

      {/* Form */}
      <section>
        <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
          {etat === 'ok' ? (
            <div>
              <p className="font-heading text-4xl leading-tight text-accent-primary sm:text-5xl">
                Your message is ready.
              </p>
              <p className="chapeau mt-6 text-text/80">
                {`Your mail client has opened with the message ready. You still have to send it — otherwise it never reaches us.`}
              </p>
            </div>
          ) : (
            <>
              <form onSubmit={onSubmit} className="space-y-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nom" className="label text-text/50">
                        Your name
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
                        Your email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={`mt-3 ${champ}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="label text-text/50">
                      Your message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={7}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your question, as precise as you can make it."
                      className={`mt-3 ${champ}`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <button
                      type="submit"
                      className="label border-2 border-text px-8 py-4 hover:bg-text hover:text-bg disabled:opacity-50"
                    >
                      Send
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
