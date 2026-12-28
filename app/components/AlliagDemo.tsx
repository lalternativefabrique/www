import { useCallback, useRef, useState } from 'react'
import { useLoop, useOnScreen, useReducedMotion, type Waiter } from '@/components/demos/playback'
import { Icone } from '@/components/Icone'
import type { Locale } from '@/lib/i18n'

type Accord = { valider: string; valide: string; annule: string }
type Ecran = {
  icone: string
  nom: string
  titre: string
  detail: string
  contenu: string
  demande: string
  reponse: string
  texte: string
  accord?: Accord
}
type Textes = {
  ouvert: string
  demander: string
  annuler: string
  legende: string
  lire: string
  pause: string
  ecrans: Ecran[]
}

const textes: Record<Locale, Textes> = {
  fr: {
    ouvert: 'Ouvert\u00a0:',
    demander: "Demande à l'assistant\u00a0:",
    annuler: 'Annuler',
    legende: "Démonstration, avec des données d'exemple.",
    lire: "Lancer l'animation",
    pause: "Mettre l'animation en pause",
    ecrans: [
      {
        icone: 'mail',
        nom: 'Mail',
        titre: 'Devis à signer',
        detail: 'Atelier Nord, ce matin',
        contenu: 'Pouvez-vous nous renvoyer le devis signé avant vendredi\u00a0?',
        demande: 'réponds que je le signe demain',
        reponse: 'Envoyer ce mail\u00a0?',
        texte: 'Bonjour, je signe le devis demain et je vous le renvoie aussitôt.',
        accord: { valider: 'Envoyer', valide: 'Mail envoyé à Atelier Nord.', annule: "Le mail n'est pas parti." },
      },
      {
        icone: 'agenda',
        nom: 'Agenda',
        titre: 'Point chantier',
        detail: 'Jeudi, de 14\u00a0h à 15\u00a0h',
        contenu: 'Atelier Nord, salle 2. Le devis, la livraison, le plan.',
        demande: 'décale-le à 15 h',
        reponse: 'Déplacer ce rendez-vous\u00a0?',
        texte: 'Point chantier, jeudi, de 15\u00a0h à 16\u00a0h.',
        accord: { valider: 'Déplacer', valide: 'Rendez-vous déplacé à 15\u00a0h.', annule: 'Le rendez-vous reste à 14\u00a0h.' },
      },
      {
        icone: 'note',
        nom: 'Notes',
        titre: 'Réunion de chantier',
        detail: 'Note, hier',
        contenu: 'Le client valide le plan. Il préfère être livré le matin.',
        demande: 'quand a lieu la livraison ?',
        reponse: 'Le 12, au matin.',
        texte: "La date vient d'un mail d'Atelier Nord, la préférence du matin de cette note.",
      },
      {
        icone: 'web',
        nom: 'Page web',
        titre: 'Aides à la rénovation',
        detail: 'renovation.exemple',
        contenu: 'Le dossier se dépose en ligne, avant la signature du devis.',
        demande: "garde l'essentiel dans une note",
        reponse: 'Note créée',
        texte: 'Aides à la rénovation\u00a0: déposer le dossier avant de signer le devis.',
      },
    ],
  },
  en: {
    ouvert: 'Open:',
    demander: 'Request to the assistant:',
    annuler: 'Cancel',
    legende: 'Demonstration, with sample data.',
    lire: 'Play the animation',
    pause: 'Pause the animation',
    ecrans: [
      {
        icone: 'mail',
        nom: 'Mail',
        titre: 'Quote to sign',
        detail: 'Atelier Nord, this morning',
        contenu: 'Could you send us the signed quote before Friday?',
        demande: 'reply that I will sign it tomorrow',
        reponse: 'Send this email?',
        texte: 'Hello, I will sign the quote tomorrow and send it straight back.',
        accord: { valider: 'Send', valide: 'Email sent to Atelier Nord.', annule: 'The email was not sent.' },
      },
      {
        icone: 'agenda',
        nom: 'Calendar',
        titre: 'Site meeting',
        detail: 'Thursday, 2 to 3 pm',
        contenu: 'Atelier Nord, room 2. The quote, the delivery, the plan.',
        demande: 'move it to 3 pm',
        reponse: 'Move this event?',
        texte: 'Site meeting, Thursday, 3 to 4 pm.',
        accord: { valider: 'Move', valide: 'Event moved to 3 pm.', annule: 'The event stays at 2 pm.' },
      },
      {
        icone: 'note',
        nom: 'Notes',
        titre: 'Site meeting notes',
        detail: 'Note, yesterday',
        contenu: 'The client approves the plan and prefers a morning delivery.',
        demande: 'when is the delivery?',
        reponse: 'On the 12th, in the morning.',
        texte: 'The date comes from an Atelier Nord email, the morning preference from this note.',
      },
      {
        icone: 'web',
        nom: 'Web page',
        titre: 'Renovation grants',
        detail: 'renovation.example',
        contenu: 'Apply online, before signing the quote.',
        demande: 'keep the key point in a note',
        reponse: 'Note created',
        texte: 'Renovation grants: apply before signing the quote.',
      },
    ],
  },
}

const FRAPPE_MS = 38
const REFLEXION_MS = 500
const LECTURE_MS = 4500

type Decision = 'attente' | 'valide' | 'annule'

export function AlliagDemo({ locale }: { locale: Locale }) {
  const t = textes[locale]
  const racine = useRef<HTMLDivElement>(null)
  const visible = useOnScreen(racine)
  const reduit = useReducedMotion()
  const [enPause, setEnPause] = useState(false)
  const [index, setIndex] = useState(0)
  const [frappe, setFrappe] = useState<number | null>(null)
  const [decision, setDecision] = useState<Decision>('attente')
  const courant = useRef(0)

  const montrer = useCallback((prochain: number) => {
    courant.current = prochain
    setIndex(prochain)
    setFrappe(null)
    setDecision('attente')
  }, [])

  const script = useCallback(
    async (wait: Waiter, isCancelled: () => boolean) => {
      await wait(LECTURE_MS)
      if (isCancelled()) return
      const prochain = (courant.current + 1) % t.ecrans.length
      montrer(prochain)
      for (let n = 0; n <= t.ecrans[prochain].demande.length; n++) {
        setFrappe(n)
        await wait(FRAPPE_MS)
        if (isCancelled()) return
      }
      await wait(REFLEXION_MS)
      if (!isCancelled()) setFrappe(null)
    },
    [t, montrer],
  )
  useLoop(visible && !enPause && !reduit, script)

  function choisir(prochain: number) {
    setEnPause(true)
    montrer(prochain)
  }

  function decider(choix: Decision) {
    setEnPause(true)
    setDecision(choix)
  }

  function basculer() {
    setFrappe(null)
    setEnPause(!enPause)
  }

  const ecran = t.ecrans[index]
  const { accord } = ecran

  return (
    <div ref={racine} className="min-w-0 border border-text/15 bg-[#1c1920] text-white">
      <div className="flex min-h-12 items-center gap-2.5 border-b border-white/15 px-4 font-semibold">
        <img src="/images/apps/alliag.svg" alt="" width={24} height={24} className="size-6" />
        Alliag
      </div>
      <div className="sm:grid sm:grid-cols-[8.5rem_1fr]">
        <ul className="grid grid-cols-4 border-b border-white/15 sm:flex sm:flex-col sm:gap-1 sm:border-r sm:border-b-0 sm:p-3">
          {t.ecrans.map(({ icone, nom }, i) => (
            <li key={nom}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => choisir(i)}
                className={`flex min-h-14 w-full cursor-pointer flex-col items-center justify-center gap-1 text-xs font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:min-h-11 sm:flex-row whitespace-nowrap sm:justify-start sm:gap-2.5 sm:px-2.5 sm:text-sm ${
                  i === index ? 'bg-[#c6a062] text-[#1c1920]' : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icone nom={icone} className="!size-5" />
                {nom}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex min-w-0 flex-col p-4 sm:p-6">
          <div className="min-h-32">
            <p className="text-sm text-white/70">{ecran.detail}</p>
            <p className="mt-1 text-xl font-bold sm:text-2xl">{ecran.titre}</p>
            <p className="mt-3 text-white/85">{ecran.contenu}</p>
          </div>

          <div className="mt-4 border border-[#c6a062] px-4 py-3">
            <p className="text-sm text-[#c6a062]">
              {t.ouvert} {ecran.titre}
            </p>
            <p className="mt-1 min-h-12 font-semibold sm:min-h-6">
              <span className="sr-only">
                {t.demander} {ecran.demande}
              </span>
              <span aria-hidden>
                {frappe === null ? ecran.demande : ecran.demande.slice(0, frappe)}
                {frappe === null ? null : <span className="ml-0.5 inline-block h-4 w-0.5 bg-[#c6a062] align-middle" />}
              </span>
            </p>
          </div>

          <div className="mt-3 min-h-52 sm:min-h-44">
            {frappe === null ? (
              <div key={index} className="bg-white p-4 text-text motion-safe:animate-[carte_0.5s_ease-out] sm:p-5">
                <p className="text-lg font-bold">{ecran.reponse}</p>
                <p className="mt-1">{ecran.texte}</p>
                {accord ? (
                  <div role="status" className="mt-4 flex min-h-11 items-center gap-3 font-semibold">
                    {decision === 'attente' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => decider('valide')}
                          className="min-h-11 cursor-pointer bg-text px-5 text-bg hover:bg-accent-primary"
                        >
                          {accord.valider}
                        </button>
                        <button
                          type="button"
                          onClick={() => decider('annule')}
                          className="min-h-11 cursor-pointer px-3 underline underline-offset-4"
                        >
                          {t.annuler}
                        </button>
                      </>
                    ) : (
                      accord[decision]
                    )}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="mt-2 flex min-h-11 items-center justify-between gap-4">
            <p className="text-sm text-white/70">{t.legende}</p>
            {reduit ? null : (
              <button
                type="button"
                aria-label={enPause ? t.lire : t.pause}
                onClick={basculer}
                className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="currentColor">
                  <path d={enPause ? 'M7 4l13 8-13 8z' : 'M6 5h4v14H6zM14 5h4v14h-4z'} />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
