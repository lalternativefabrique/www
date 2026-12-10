import { useState } from 'react'
import { useLocale } from '@/lib/i18n'
import { bornes, creerDon, type Contributeur } from '@/server/don'

const CONTACT = 'contact@lalter.org'

const MONTANTS = [500, 1000, 2500, 5000]
const DEFAUT = 2500

type Etat = 'repos' | 'envoi' | 'erreur'
type Champ = 'montant' | 'email' | 'nom' | 'adresse' | null

/**
 * Reads a typed amount as cents. Accepts the comma French keyboards produce,
 * and the spaces pasted from a formatted figure. Null when it is not a number.
 */
function centimes(saisie: string): number | null {
  const brut = saisie.replace(/\s/g, '').replace(',', '.')
  if (brut === '') return null
  const n = Number(brut)
  return Number.isFinite(n) ? Math.round(n * 100) : null
}

function euros(cents: number, locale: 'fr' | 'en'): string {
  return new Intl.NumberFormat(locale === 'en' ? 'en-IE' : 'fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}

const copy = {
  fr: {
    kicker: 'Contribution directe',
    titre: 'Nous soutenir.',
    chapeau:
      "Pour nous soutenir, vous pouvez aussi faire un don, sans acheter une application dont vous n'avez pas l'usage. Il va directement à l'organisation qui fait tourner les applications.",
    entrees: [
      {
        dt: 'Ce que ça paie',
        dd: "Les applications déjà créées, pour qu'elles continuent de tourner. Notre indépendance, sans investisseur. Et les projets suivants, dans l'ordre annoncé.",
      },
      {
        dt: 'Ce que vous recevez',
        dd: "Une facture, disponible sur demande. Ce n'est pas un reçu fiscal.",
      },
      {
        dt: 'Paiement unique',
        dd: "Une fois, et c'est tout. Rien ne se reconduit, aucune carte n'est enregistrée chez nous.",
      },
    ],
    combien: 'Combien',
    montantLabel: 'Montant en euros',
    montantAide: 'De 1 € à 5 000 €. Modifiable librement.',
    emailLabel: 'Votre adresse email',
    emailPlaceholder: 'vous@exemple.fr',
    emailAide: "Pour vous recontacter au sujet de cette contribution, et rien d'autre.",
    nomLabel: 'Nom (facultatif)',
    nomPlaceholder: 'Pour la facture',
    nomAide: 'Tel que ça doit apparaître sur la facture.',
    contributeurLegende: 'Vous contribuez en tant que',
    contributeurs: {
      particulier: 'Particulier',
      organisation: 'Association ou entreprise',
    },
    raisonSocialeLabel: 'Raison sociale',
    raisonSocialePlaceholder: 'Association Les Amis du Quartier',
    adresseLabel: 'Adresse',
    adressePlaceholder: '12 rue de la Paix',
    villeLabel: 'Code postal et ville',
    villePlaceholder: '75002 Paris',
    sirenLabel: 'SIREN (facultatif)',
    organisationAide:
      "La facture est établie à ce nom et à cette adresse. Ce n'est pas un reçu fiscal.",
    soumettre: (m: string) => `Contribuer à hauteur de ${m}`,
    redirection: 'Redirection…',
    redirectionAnnonce: 'Redirection vers la page de paiement.',
    mentionPsp:
      'Le paiement se fait sur la page sécurisée de notre prestataire. Nous ne voyons jamais votre numéro de carte.',
    erreurs: {
      montantVide: 'Indiquez un montant.',
      montantIllisible:
        'Ce montant ne se lit pas. Des chiffres, avec une virgule si besoin.',
      montantMin: 'Le minimum est de 1 €.',
      montantMax: `Le maximum en ligne est de 5 000 €. Au-delà, écrivez-nous à ${CONTACT}.`,
      emailVide: 'Indiquez une adresse email : elle nous permet de vous retrouver.',
      emailInvalide: 'Cette adresse ne semble pas valide.',
      raisonSocialeVide: 'Indiquez le nom de la structure, tel qu’il doit figurer sur la facture.',
      adresseVide: 'Indiquez l’adresse de facturation : une facture à une structure doit la porter.',
      organisationsFermees: `Les contributions au nom d'une structure ne sont pas encore ouvertes en ligne. Écrivez-nous à ${CONTACT}.`,
      serveur: `Le paiement n'est pas joignable pour le moment. Réessayez dans un instant, ou écrivez-nous à ${CONTACT}.`,
      refuse:
        'Ce montant a été refusé. Il doit être compris entre 1 € et 5 000 €.',
    },
  },
  en: {
    kicker: 'Direct contribution',
    titre: 'Support us.',
    chapeau:
      'To support us, you can also make a donation, without buying an application you do not need. It goes directly to the organisation that keeps the applications running.',
    entrees: [
      {
        dt: 'What it pays for',
        dd: 'The applications already built, so they keep running. Our independence, with no investor. And the next projects, in the announced order.',
      },
      {
        dt: 'What you get',
        dd: 'An invoice, available on request. It is not a tax receipt.',
      },
      {
        dt: 'One-off payment',
        dd: 'Once, and that is all. Nothing recurs, no card is stored with us.',
      },
    ],
    combien: 'How much',
    montantLabel: 'Amount in euros',
    montantAide: 'From €1 to €5,000. Change it freely.',
    emailLabel: 'Your email address',
    emailPlaceholder: 'you@example.com',
    emailAide: 'To reach you about this contribution, and nothing else.',
    nomLabel: 'Name (optional)',
    nomPlaceholder: 'For the invoice',
    nomAide: 'As it should appear on the invoice.',
    contributeurLegende: 'You contribute as',
    contributeurs: {
      particulier: 'An individual',
      organisation: 'An association or a company',
    },
    raisonSocialeLabel: 'Legal name',
    raisonSocialePlaceholder: 'Neighbourhood Friends Association',
    adresseLabel: 'Address',
    adressePlaceholder: '12 rue de la Paix',
    villeLabel: 'Postcode and city',
    villePlaceholder: '75002 Paris',
    sirenLabel: 'SIREN (optional)',
    organisationAide:
      'The invoice is made out to this name and address. It is not a tax receipt.',
    soumettre: (m: string) => `Contribute ${m}`,
    redirection: 'Redirecting…',
    redirectionAnnonce: 'Redirecting to the payment page.',
    mentionPsp:
      "Payment happens on our provider's secure page. We never see your card number.",
    erreurs: {
      montantVide: 'Enter an amount.',
      montantIllisible:
        'That amount cannot be read. Digits only, with a decimal point if needed.',
      montantMin: 'The minimum is €1.',
      montantMax: `The online maximum is €5,000. Above that, write to us at ${CONTACT}.`,
      emailVide: 'Enter an email address: it lets us find your contribution.',
      emailInvalide: 'That address does not look valid.',
      raisonSocialeVide: 'Enter the organisation’s name, as it should appear on the invoice.',
      adresseVide: 'Enter the billing address: an invoice to an organisation must carry it.',
      organisationsFermees: `Contributions on behalf of an organisation are not open online yet. Write to us at ${CONTACT}.`,
      serveur: `Payment is unreachable right now. Try again in a moment, or write to us at ${CONTACT}.`,
      refuse: 'That amount was refused. It must be between €1 and €5,000.',
    },
  },
} as const

export function Participation() {
  const locale = useLocale()
  const t = copy[locale]

  const [montant, setMontant] = useState(String(DEFAUT / 100))
  const [email, setEmail] = useState('')
  const [nom, setNom] = useState('')
  const [contributeur, setContributeur] = useState<Contributeur>('particulier')
  const [adresse, setAdresse] = useState('')
  const [ville, setVille] = useState('')
  const [siren, setSiren] = useState('')
  const [etat, setEtat] = useState<Etat>('repos')
  const [soumis, setSoumis] = useState(false)
  const [erreurGlobale, setErreurGlobale] = useState('')

  const cents = centimes(montant)
  const enCours = etat === 'envoi'
  const organisation = contributeur === 'organisation'

  function erreurDe(champ: Exclude<Champ, null>): string {
    if (!soumis) return ''
    if (champ === 'montant') {
      if (montant.trim() === '') return t.erreurs.montantVide
      if (cents === null) return t.erreurs.montantIllisible
      if (cents < bornes.minCents) return t.erreurs.montantMin
      if (cents > bornes.maxCents) return t.erreurs.montantMax
      return ''
    }
    if (champ === 'nom') {
      return organisation && nom.trim() === '' ? t.erreurs.raisonSocialeVide : ''
    }
    if (champ === 'adresse') {
      return organisation && (adresse.trim() === '' || ville.trim() === '')
        ? t.erreurs.adresseVide
        : ''
    }
    if (email.trim() === '') return t.erreurs.emailVide
    if (!email.includes('@')) return t.erreurs.emailInvalide
    return ''
  }

  const erreurMontant = erreurDe('montant')
  const erreurEmail = erreurDe('email')
  const erreurNom = erreurDe('nom')
  const erreurAdresse = erreurDe('adresse')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSoumis(true)
    setErreurGlobale('')

    const valeur = centimes(montant)
    if (
      valeur === null ||
      valeur < bornes.minCents ||
      valeur > bornes.maxCents ||
      !email.includes('@') ||
      (organisation &&
        (nom.trim() === '' || adresse.trim() === '' || ville.trim() === ''))
    ) {
      return
    }

    setEtat('envoi')
    try {
      const res = await creerDon({
        data: {
          amountCents: valeur,
          email,
          name: nom,
          locale,
          contributeur,
          ...(organisation ? { adresse: [adresse, ville], siren } : {}),
        },
      })
      if (!res.ok) {
        const messages: Partial<Record<typeof res.reason, string>> = {
          'invalid-amount': t.erreurs.refuse,
          'invalid-organisation': t.erreurs.adresseVide,
          'organisations-closed': t.erreurs.organisationsFermees,
        }
        setErreurGlobale(messages[res.reason] ?? t.erreurs.serveur)
        setEtat('erreur')
        return
      }
      // The browser is leaving. The button stays disabled: re-enabling it here
      // is what lets a second click open a second payment.
      window.location.href = res.redirectURL
    } catch {
      setErreurGlobale(t.erreurs.serveur)
      setEtat('erreur')
    }
  }

  const champClass =
    'w-full border-2 border-current bg-transparent px-4 py-3 text-base placeholder:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bg focus-visible:ring-offset-2 focus-visible:ring-offset-accent-secondary'

  return (
    <div className="grid gap-10 sm:grid-cols-12">
      <div className="sm:col-span-5">
        <p className="chapeau opacity-90">{t.chapeau}</p>
        <dl className="mt-10 space-y-6 border-t-2 border-current pt-8">
          {t.entrees.map((e) => (
            <div key={e.dt}>
              <dt className="label opacity-70">{e.dt}</dt>
              <dd className="mt-2 text-base opacity-90">{e.dd}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="sm:col-span-6 sm:col-start-7">
        <form
          onSubmit={onSubmit}
          aria-busy={enCours}
          className="border-2 border-current p-6 sm:p-8"
        >
          <fieldset disabled={enCours} className="border-0 p-0">
            <legend className="label opacity-70">{t.combien}</legend>

            <div className="mt-4 grid grid-cols-4 gap-px bg-current">
              {MONTANTS.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={cents === m}
                  onClick={() => setMontant(String(m / 100))}
                  className={`label bg-accent-secondary py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bg focus-visible:ring-inset ${
                    cents === m ? 'bg-bg text-accent-secondary' : 'hover:opacity-70'
                  }`}
                >
                  {euros(m, locale)}
                </button>
              ))}
            </div>

            <label htmlFor="don-montant" className="label mt-6 block opacity-70">
              {t.montantLabel}
            </label>
            <div className="relative mt-2">
              <input
                id="don-montant"
                type="text"
                inputMode="decimal"
                value={montant}
                onChange={(e) =>
                  setMontant(e.target.value.replace(/[^0-9., ]/g, ''))
                }
                aria-invalid={Boolean(erreurMontant)}
                aria-describedby={`don-montant-aide${erreurMontant ? ' don-montant-erreur' : ''}`}
                className={`${champClass} pr-10 ${erreurMontant ? 'border-warm' : ''}`}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-base opacity-60"
              >
                €
              </span>
            </div>
            <p id="don-montant-aide" className="mt-2 text-sm opacity-90">
              {t.montantAide}
            </p>
            {erreurMontant ? (
              <p id="don-montant-erreur" className="mt-2 text-sm text-warm">
                {erreurMontant}
              </p>
            ) : null}

            <label htmlFor="don-email" className="label mt-8 block opacity-70">
              {t.emailLabel}
            </label>
            <input
              id="don-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              aria-invalid={Boolean(erreurEmail)}
              aria-describedby={`don-email-aide${erreurEmail ? ' don-email-erreur' : ''}`}
              className={`${champClass} mt-2 ${erreurEmail ? 'border-warm' : ''}`}
            />
            <p id="don-email-aide" className="mt-2 text-sm opacity-90">
              {t.emailAide}
            </p>
            {erreurEmail ? (
              <p id="don-email-erreur" className="mt-2 text-sm text-warm">
                {erreurEmail}
              </p>
            ) : null}

            <fieldset className="mt-8 border-0 p-0">
              <legend className="label opacity-70">{t.contributeurLegende}</legend>
              <div className="mt-2 grid grid-cols-2 gap-px bg-current">
                {(['particulier', 'organisation'] as const).map((c) => (
                  <label
                    key={c}
                    className={`label cursor-pointer bg-accent-secondary px-3 py-3 text-center focus-within:ring-2 focus-within:ring-bg focus-within:ring-inset ${
                      contributeur === c ? 'bg-bg text-accent-secondary' : 'hover:opacity-70'
                    }`}
                  >
                    <input
                      type="radio"
                      name="don-contributeur"
                      value={c}
                      checked={contributeur === c}
                      onChange={() => setContributeur(c)}
                      className="sr-only"
                    />
                    {t.contributeurs[c]}
                  </label>
                ))}
              </div>
            </fieldset>

            <label htmlFor="don-nom" className="label mt-8 block opacity-70">
              {organisation ? t.raisonSocialeLabel : t.nomLabel}
            </label>
            <input
              id="don-nom"
              type="text"
              autoComplete={organisation ? 'organization' : 'name'}
              required={organisation}
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder={organisation ? t.raisonSocialePlaceholder : t.nomPlaceholder}
              aria-invalid={Boolean(erreurNom)}
              aria-describedby={`don-nom-aide${erreurNom ? ' don-nom-erreur' : ''}`}
              className={`${champClass} mt-2 ${erreurNom ? 'border-warm' : ''}`}
            />
            <p id="don-nom-aide" className="mt-2 text-sm opacity-90">
              {organisation ? t.organisationAide : t.nomAide}
            </p>
            {erreurNom ? (
              <p id="don-nom-erreur" className="mt-2 text-sm text-warm">
                {erreurNom}
              </p>
            ) : null}

            {organisation ? (
              <>
                <label htmlFor="don-adresse" className="label mt-8 block opacity-70">
                  {t.adresseLabel}
                </label>
                <input
                  id="don-adresse"
                  type="text"
                  autoComplete="address-line1"
                  required
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                  placeholder={t.adressePlaceholder}
                  aria-invalid={Boolean(erreurAdresse)}
                  aria-describedby={erreurAdresse ? 'don-adresse-erreur' : undefined}
                  className={`${champClass} mt-2 ${erreurAdresse ? 'border-warm' : ''}`}
                />

                <label htmlFor="don-ville" className="label mt-6 block opacity-70">
                  {t.villeLabel}
                </label>
                <input
                  id="don-ville"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={ville}
                  onChange={(e) => setVille(e.target.value)}
                  placeholder={t.villePlaceholder}
                  aria-invalid={Boolean(erreurAdresse)}
                  aria-describedby={erreurAdresse ? 'don-adresse-erreur' : undefined}
                  className={`${champClass} mt-2 ${erreurAdresse ? 'border-warm' : ''}`}
                />
                {erreurAdresse ? (
                  <p id="don-adresse-erreur" className="mt-2 text-sm text-warm">
                    {erreurAdresse}
                  </p>
                ) : null}

                <label htmlFor="don-siren" className="label mt-6 block opacity-70">
                  {t.sirenLabel}
                </label>
                <input
                  id="don-siren"
                  type="text"
                  inputMode="numeric"
                  value={siren}
                  onChange={(e) => setSiren(e.target.value.replace(/[^0-9 ]/g, ''))}
                  placeholder="123 456 789"
                  className={`${champClass} mt-2`}
                />
              </>
            ) : null}
          </fieldset>

          <button
            type="submit"
            disabled={enCours}
            className="label mt-8 w-full border-2 border-current px-6 py-4 hover:bg-bg hover:text-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bg focus-visible:ring-offset-2 focus-visible:ring-offset-accent-secondary disabled:opacity-50"
          >
            {enCours
              ? t.redirection
              : t.soumettre(euros(cents ?? DEFAUT, locale))}
          </button>

          <p aria-live="polite" className="sr-only">
            {enCours ? t.redirectionAnnonce : ''}
          </p>

          <p className="mt-4 text-sm opacity-90">{t.mentionPsp}</p>

          {erreurGlobale ? (
            <p role="alert" className="mt-6 border-2 border-warm p-4 text-sm">
              {erreurGlobale}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  )
}
