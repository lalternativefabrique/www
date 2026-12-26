import { useCallback, useRef, useState } from 'react'
import { useLoop, useOnScreen, useReducedMotion, type Waiter } from '@/components/demos/playback'
import { Icone } from '@/components/Icone'
import type { Locale } from '@/lib/i18n'

type Outil = 'jour' | 'mail' | 'agenda' | 'documents' | 'notes' | 'assistant'
type Etape = { icone: string; nom: string; texte: string; lien: string }
type Scenario = { titre: string; etapes: Etape[] }

const textes: Record<Locale, { fenetre: string; question: string; outils: Record<Outil, string>; legende: string; lire: string; pause: string; scenarios: Scenario[] }> = {
  fr: {
    fenetre: 'Epingl — démonstration',
    question: 'Que souhaitez-vous faire\u00a0?',
    outils: {
      jour: "Aujourd'hui",
      mail: 'Messagerie',
      agenda: 'Agenda',
      documents: 'Documents',
      notes: 'Notes',
      assistant: 'Assistant',
    },
    legende: "Illustration d'usage — données d'exemple",
    lire: "Lancer l'animation",
    pause: "Mettre l'animation en pause",
    scenarios: [
      {
        titre: 'Un mail',
        etapes: [
          { icone: 'mail', nom: 'Mail', texte: 'Atelier Nord vous demande de renvoyer le devis signé avant vendredi.', lien: 'Source : échange du 12 décembre' },
          { icone: 'note', nom: 'Note', texte: 'Chantier Nord : le devis, la livraison, le plan.', lien: 'Reliée au mail' },
          { icone: 'tache', nom: 'Tâche', texte: 'Signer le devis, demain à 9 h.', lien: 'Reliée au mail' },
        ],
      },
      {
        titre: 'Un site',
        etapes: [
          { icone: 'web', nom: 'Site web', texte: 'Aides à la rénovation', lien: 'Gardé dans votre littérature' },
          { icone: 'synthese', nom: 'Synthèse', texte: 'Le dossier se dépose avant la signature du devis.', lien: 'Faite à votre demande' },
          { icone: 'note', nom: 'Note', texte: 'Déposer le dossier avant de signer.', lien: 'À compléter avec vos mots' },
          { icone: 'partage', nom: 'Partage', texte: "La note est prête pour l'équipe.", lien: 'Par mail ou par lien' },
        ],
      },
      {
        titre: 'Une note',
        etapes: [
          { icone: 'note', nom: 'Note', texte: 'Le client valide le plan. Livraison le 12.', lien: 'Vous écrivez, tout part de là' },
          { icone: 'tache', nom: 'Tâche', texte: 'Appeler le client demain à 10 h.', lien: 'Reliée à la note' },
          { icone: 'agenda', nom: 'Votre temps', texte: 'Demain, 10 h : appeler le client.', lien: 'Sur la ligne de votre semaine' },
        ],
      },
      {
        titre: 'Un texte',
        etapes: [
          { icone: 'note', nom: 'Note', texte: "Le compte rendu de la réunion.", lien: 'Votre point de départ' },
          { icone: 'assistant', nom: 'Assistant', texte: 'Que manque-t-il à ce texte ?', lien: 'Il répond avec la note ouverte' },
          { icone: 'crayon', nom: 'Rédaction', texte: 'Le texte est relu et amélioré.', lien: 'Vous gardez le dernier mot' },
        ],
      },
    ],
  },
  en: {
    fenetre: 'Epingl — demo',
    question: 'What would you like to do?',
    outils: {
      jour: 'Today',
      mail: 'Mail',
      agenda: 'Calendar',
      documents: 'Documents',
      notes: 'Notes',
      assistant: 'Assistant',
    },
    legende: 'Usage illustration — sample data',
    lire: 'Play the animation',
    pause: 'Pause the animation',
    scenarios: [
      {
        titre: 'An email',
        etapes: [
          { icone: 'mail', nom: 'Mail', texte: 'Atelier Nord asks for the signed quote before Friday.', lien: 'Source: exchange of 12 December' },
          { icone: 'note', nom: 'Note', texte: 'North site: the quote, the delivery, the plan.', lien: 'Linked to the email' },
          { icone: 'tache', nom: 'Task', texte: 'Sign the quote, tomorrow at 9.', lien: 'Linked to the email' },
        ],
      },
      {
        titre: 'A website',
        etapes: [
          { icone: 'web', nom: 'Website', texte: 'Renovation grants', lien: 'Kept in your library' },
          { icone: 'synthese', nom: 'Summary', texte: 'The application goes in before the quote is signed.', lien: 'Made when you ask for it' },
          { icone: 'note', nom: 'Note', texte: 'Send the application before signing.', lien: 'Yours to complete' },
          { icone: 'partage', nom: 'Share', texte: 'The note is ready for the team.', lien: 'By email or by link' },
        ],
      },
      {
        titre: 'A note',
        etapes: [
          { icone: 'note', nom: 'Note', texte: 'The client approves the plan. Delivery on the 12th.', lien: 'You write, it all starts here' },
          { icone: 'tache', nom: 'Task', texte: 'Call the client tomorrow at 10.', lien: 'Linked to the note' },
          { icone: 'agenda', nom: 'Your time', texte: 'Tomorrow, 10:00: call the client.', lien: "On your week's timeline" },
        ],
      },
      {
        titre: 'A text',
        etapes: [
          { icone: 'note', nom: 'Note', texte: 'The meeting report.', lien: 'Your starting point' },
          { icone: 'assistant', nom: 'Assistant', texte: 'What is missing from this text?', lien: 'It answers with the open note' },
          { icone: 'crayon', nom: 'Writing', texte: 'The text is reviewed and improved.', lien: 'You have the last word' },
        ],
      },
    ],
  },
}

const outilParIcone: Record<string, Outil> = {
  mail: 'mail',
  note: 'notes',
  tache: 'jour',
  web: 'documents',
  synthese: 'assistant',
  partage: 'mail',
  agenda: 'agenda',
  assistant: 'assistant',
  crayon: 'documents',
}

const DUREE_ETAPE_MS = 2000
const DUREE_FIN_MS = 3200

function posture(recul: number) {
  if (recul < 0) return { transform: 'translateY(4rem) rotate(3deg)', opacity: 0 }
  if (recul === 0) return { transform: 'none', opacity: 1 }
  const penche = recul % 2 ? -2 : 1.5
  return {
    transform: `translateY(${-0.9 * recul}rem) scale(${1 - 0.05 * recul}) rotate(${penche}deg)`,
    opacity: recul > 2 ? 0 : 1 - 0.3 * recul,
  }
}

export function EpinglParcours({ locale }: { locale: Locale }) {
  const { scenarios, lire, pause, fenetre, question, outils, legende } = textes[locale]
  const racine = useRef<HTMLDivElement>(null)
  const visible = useOnScreen(racine)
  const reduit = useReducedMotion()
  const [enPause, setEnPause] = useState(false)
  const position = useRef({ scenario: 0, etape: 0 })
  const [{ scenario, etape }, setPosition] = useState(position.current)

  const aller = useCallback((prochaine: { scenario: number; etape: number }) => {
    position.current = prochaine
    setPosition(prochaine)
  }, [])

  const script = useCallback(
    async (wait: Waiter, isCancelled: () => boolean) => {
      const p = position.current
      const derniere = p.etape === scenarios[p.scenario].etapes.length - 1
      await wait(derniere ? DUREE_FIN_MS : DUREE_ETAPE_MS)
      if (isCancelled() || position.current !== p) return
      aller(
        derniere
          ? { scenario: (p.scenario + 1) % scenarios.length, etape: 0 }
          : { ...p, etape: p.etape + 1 },
      )
    },
    [scenarios, aller],
  )
  useLoop(visible && !enPause && !reduit, script)

  const { etapes } = scenarios[scenario]
  const avancee = etape / (etapes.length - 1)

  const outilActif = outilParIcone[etapes[etape].icone]

  return (
    <div ref={racine} className="min-w-0 bg-text text-bg">
      <div className="flex min-h-11 items-center justify-between border-b border-bg/20 px-4 text-sm font-semibold">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-bg/40" />
          ))}
        </span>
        {fenetre}
      </div>
      <div className="sm:grid sm:grid-cols-[8.5rem_1fr]">
        <ul aria-hidden className="hidden space-y-2 border-r border-bg/20 p-3 text-sm sm:block">
          <li className="px-2.5 py-2 font-semibold">Epingl</li>
          {(Object.keys(outils) as Outil[]).map((outil) => (
            <li
              key={outil}
              className={`px-2.5 py-2 transition-colors duration-500 ${outil === outilActif ? 'bg-accent-primary text-bg' : 'text-bg/75'}`}
            >
              {outils[outil]}
            </li>
          ))}
        </ul>
        <div className="min-w-0 p-4 sm:p-5">
          <p className="text-lg font-semibold sm:text-xl">{question}</p>
          <ul className="mt-4 mb-7 flex flex-wrap gap-2">
            {scenarios.map(({ titre }, i) => (
              <li key={titre}>
                <button
                  type="button"
                  aria-pressed={i === scenario}
                  onClick={() => aller({ scenario: i, etape: 0 })}
                  className={`min-h-10 cursor-pointer border px-3 text-sm font-semibold ${
                    i === scenario ? 'border-peach bg-peach text-text' : 'border-bg/40 hover:border-bg'
                  }`}
                >
                  {titre}
                </button>
              </li>
            ))}
          </ul>
          <ol className="relative flex justify-between">
            <li aria-hidden className="absolute inset-x-5 top-5 h-0.5 bg-bg/20 sm:inset-x-6 sm:top-6">
              <span
                className="block h-full origin-left bg-peach transition-transform duration-700 ease-out"
                style={{ transform: `scaleX(${avancee})` }}
              />
            </li>
            {etapes.map(({ icone, nom }, i) => (
              <li key={`${scenario}-${nom}`} className="relative">
                <button
                  type="button"
                  aria-label={nom}
                  aria-current={i === etape ? 'step' : undefined}
                  onClick={() => {
                    setEnPause(true)
                    aller({ scenario, etape: i })
                  }}
                  className={`grid size-10 cursor-pointer place-items-center transition duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg sm:size-12 ${
                    i <= etape ? 'bg-peach text-text' : 'bg-accent-secondary text-peach'
                  } ${i === etape ? 'scale-110' : ''}`}
                >
                  <Icone nom={icone} />
                </button>
              </li>
            ))}
          </ol>

          <div className="relative mt-14 h-52 sm:h-44">
            {etapes.map(({ icone, nom, texte, lien }, i) => (
              <article
                key={`${scenario}-${nom}`}
                aria-hidden={i !== etape}
                className="absolute inset-0 flex flex-col bg-bg p-5 text-text transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.9,0.25,1.15)] motion-reduce:transition-none sm:p-6"
                style={{ ...posture(etape - i), zIndex: i }}
              >
                {i === etape ? (
                  <svg
                    key={`${scenario}-${etape}`}
                    viewBox="0 0 24 32"
                    aria-hidden
                    className="absolute -top-5 left-1/2 h-8 w-6 -translate-x-1/2 motion-safe:animate-[epingle_0.7s_cubic-bezier(0.3,1.5,0.5,1)_both]"
                  >
                    <path d="M12 16v14" stroke="#0b5c69" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="12" cy="9" r="8" fill="#ff9e70" />
                  </svg>
                ) : null}
                <p className="flex items-center gap-2.5 text-sm text-accent-primary">
                  <Icone nom={icone} />
                  {nom}
                </p>
                <p className="mt-3 text-lg leading-snug font-semibold sm:text-xl">{texte}</p>
                <p className="mt-auto flex items-center gap-2 text-sm">
                  <span aria-hidden className="size-2 bg-[#ff9e70]" />
                  {lien}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-3 flex min-h-11 items-center justify-between gap-4">
            <p className="text-sm text-bg/75">{legende}</p>
            {reduit ? null : (
              <button
                type="button"
                aria-label={enPause ? lire : pause}
                onClick={() => setEnPause(!enPause)}
                className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-text"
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
