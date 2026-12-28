import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { AlliagDemo } from '@/components/AlliagDemo'
import { Icone } from '@/components/Icone'
import { Inscription } from '@/components/Inscription'
import type { Locale } from '@/lib/i18n'

const GITHUB = 'https://github.com/lalternativefabrique'

const textes = {
  fr: {
    rubrique: "L'Alternative Fabrique",
    titre: ['La fabrique', 'numérique souveraine.'],
    chapeau: 'La Fabrique conçoit et construit les outils numériques du quotidien. De leurs fondations techniques aux applications, nous maîtrisons leur développement pour les rendre indépendants et durables.',
    ambition: "Notre écosystème prend forme autour d'Alliag, notre espace de travail, de Messag, notre messagerie, et de Buul, notre moteur de recherche en développement.",
    decouvrir: 'Découvrir les applications',
    demarche: 'Comprendre notre démarche',
    contact: '/contact',
    ecosysteme: {
      titre: 'Les applications de la Fabrique',
      alliag: 'Votre espace de travail · Sur invitation',
      messag: 'Toutes vos boîtes mail · Disponible',
      buul: 'Votre recherche · En développement',
      socle: 'Un socle technique commun',
      detail: 'Identité · IA · stockage · infrastructure',
      france: 'Conçu et hébergé en France',
    },
    reperes: ['Développé en France', 'Données hébergées en France', "Socle ouvert à l'examen", 'Modèle par abonnement'],
    socle: {
      rubrique: 'Les fondations',
      titre: "Notre premier investissement, c'est le socle technique.",
      ouvert: 'Une partie est publiée sur GitHub pour que chacun puisse examiner le code.',
      lien: 'Voir le GitHub',
      depots: [
        ['sklp', 'Met nos applications en ligne et les surveille', 'BSL 1.1'],
        ['cortex', "Fait travailler l'assistant dans des limites fixées", 'BSL 1.1'],
        ['eventkit', 'La base commune de nos services', 'MPL 2.0'],
        ['searchkit', 'Cherche sur le web et vérifie les contenus', 'MPL 2.0'],
        ['editorkit', "L'éditeur de texte", 'MPL 2.0'],
        ['skt', 'Installe les outils de nos développeurs', 'MIT'],
        ['spore-sdk', 'Envoie les e-mails', 'MIT'],
      ],
    },
    applications: {
      rubrique: 'Nos applications',
      titre: 'Des applications qui se complètent.',
      texte: 'Alliag réunit les usages. Messag fournit la messagerie et Buul prépare le prochain volet : la recherche.',
      to: '/outils',
      lien: 'Toutes nos applications',
    },
    alliag: {
      statut: 'Disponible sur invitation · Notre produit phare',
      accroche: 'Tout votre travail, au même endroit.',
      texte: "Alliag est un navigateur qui réunit vos mails, votre agenda, vos notes, vos fichiers et vos tâches. Son assistant sait ce que vous avez ouvert. Il demande votre accord avant d'envoyer un mail ou de déplacer un rendez-vous.",
      acces: 'Sur le web et sur Linux. macOS et mobile à venir.',
      lien: 'Aller sur Alliag',
    },
    messag: {
      statut: 'Disponible',
      accroche: 'Toutes vos boîtes mail au même endroit.',
      texte: "Orange, Free, SFR, La Poste : vos adresses arrivent dans une seule boîte, sur un cloud souverain européen. Vous répondez depuis chacune d'elles.",
      lien: 'Découvrir Messag',
      boite: 'Toutes vos boîtes',
      cloud: 'Hébergé en France, chez OVHcloud',
      messages: [
        ['orange', 'Orange', 'Atelier Nord', 'Devis à signer'],
        ['gmail', 'Gmail', 'Imprimerie', 'Épreuves à valider'],
        ['laposte', 'La Poste', 'Mairie', 'Dossier reçu'],
        ['free', 'Free', 'Salon du bâtiment', 'Stand confirmé'],
      ],
      legende: "Données d'exemple · Gmail et Outlook s'ajoutent depuis l'application mobile",
    },
    buul: {
      statut: 'En développement',
      accroche: 'Rechercher au plus près.',
      texte: 'Un moteur de recherche en développement, pensé autour des commerces de proximité, de la culture et des médias indépendants.',
      lien: 'En cours de développement',
      recherche: 'Librairies à Bayonne',
      resultats: [
        ['Librairies de proximité', 'Adresses et horaires'],
        ['Actualités et culture locales', 'Sources et publications indépendantes'],
      ],
      legende: 'Aperçu du concept · Produit en développement',
    },
    engagement: {
      rubrique: 'Notre engagement',
      titre: 'La souveraineté, un principe de conception.',
      texte: 'Elle se décide dès la construction : où sont les données, qui fait évoluer les outils, et avec quoi ils fonctionnent.',
      points: [
        ['Maîtrise', 'Les données sont hébergées en France, chez Scaleway et OVHcloud, dans le cadre du droit européen.'],
        ['Continuité', 'Nous concevons nos produits et les fondations qui les font tourner. Leurs évolutions se décident ici.'],
        ['Compatibilité', 'Alliag est un navigateur : Google Docs, Notion, Word et Excel en ligne s’y ouvrent. Vous changez d’outil quand vous en avez envie.'],
      ],
    },
    suite: {
      titre: 'Construisons la suite.',
      texte: 'Financeurs, partenaires, utilisateurs : échangeons sur les produits et le développement de la Fabrique.',
      parler: 'Parlons-en',
      contribuer: 'Contribuer',
      to: '/pot',
      hash: 'participer',
    },
  },
  en: {
    rubrique: "L'Alternative Fabrique",
    titre: ['The sovereign', 'digital workshop.'],
    chapeau: 'The workshop designs and builds everyday digital tools. From their technical foundations to the applications, we control their development to make them independent and lasting.',
    ambition: 'Our ecosystem is taking shape around Alliag, our workspace, Messag, our mail, and Buul, our search engine in development.',
    decouvrir: 'Discover the applications',
    demarche: 'Understand our approach',
    contact: '/en/contact',
    ecosysteme: {
      titre: 'The applications of the workshop',
      alliag: 'Your workspace · By invitation',
      messag: 'All your mailboxes · Available',
      buul: 'Your search · In development',
      socle: 'A shared technical foundation',
      detail: 'Identity · AI · storage · infrastructure',
      france: 'Designed and hosted in France',
    },
    reperes: ['Developed in France', 'Data hosted in France', 'Foundation open to review', 'Subscription model'],
    socle: {
      rubrique: 'The foundations',
      titre: 'Our first investment is the technical foundation.',
      ouvert: 'Part of it is published on GitHub so that anyone can examine the code.',
      lien: 'See our GitHub',
      depots: [
        ['sklp', 'Puts our applications online and watches over them', 'BSL 1.1'],
        ['cortex', 'Lets the assistant work within set limits', 'BSL 1.1'],
        ['eventkit', 'The common base of our services', 'MPL 2.0'],
        ['searchkit', 'Searches the web and checks content', 'MPL 2.0'],
        ['editorkit', 'The text editor', 'MPL 2.0'],
        ['skt', "Installs our developers' tools", 'MIT'],
        ['spore-sdk', 'Sends email', 'MIT'],
      ],
    },
    applications: {
      rubrique: 'Our applications',
      titre: 'Applications that complete each other.',
      texte: 'Alliag brings everyday uses together. Messag provides the mail and Buul prepares the next step: search.',
      to: '/en/outils',
      lien: 'All our applications',
    },
    alliag: {
      statut: 'Available by invitation · Our flagship product',
      accroche: 'All your work, in one place.',
      texte: 'Alliag is a browser that brings together your mail, calendar, notes, files and tasks. Its assistant knows what you have open. It asks for your approval before sending an email or moving an event.',
      acces: 'On the web and on Linux. macOS and mobile to come.',
      lien: 'Go to Alliag',
    },
    messag: {
      statut: 'Available',
      accroche: 'All your mailboxes in one place.',
      texte: 'Orange, Free, SFR, La Poste: your addresses arrive in a single inbox, on a sovereign European cloud. You reply from each of them.',
      lien: 'Discover Messag',
      boite: 'All your mailboxes',
      cloud: 'Hosted in France, with OVHcloud',
      messages: [
        ['orange', 'Orange', 'Atelier Nord', 'Quote to sign'],
        ['gmail', 'Gmail', 'Printer', 'Proofs to approve'],
        ['laposte', 'La Poste', 'Town hall', 'File received'],
        ['free', 'Free', 'Building fair', 'Stand confirmed'],
      ],
      legende: 'Sample data · Gmail and Outlook are added from the mobile app',
    },
    buul: {
      statut: 'In development',
      accroche: 'Search closer to home.',
      texte: 'A search engine in development, designed around local shops, culture and independent media.',
      lien: 'Currently in development',
      recherche: 'Bookshops in Bayonne',
      resultats: [
        ['Local bookshops', 'Addresses and opening hours'],
        ['Local news and culture', 'Independent sources and publications'],
      ],
      legende: 'Concept preview · Product in development',
    },
    engagement: {
      rubrique: 'Our commitment',
      titre: 'Sovereignty as a design principle.',
      texte: 'It is decided from the start: where the data lives, who makes the tools evolve, and what they work with.',
      points: [
        ['Control', 'Data is hosted in France, with Scaleway and OVHcloud, under European law.'],
        ['Continuity', 'We design our products and the foundations that run them. Their evolution is decided here.'],
        ['Compatibility', 'Alliag is a browser: Google Docs, Notion, Word and Excel online open in it. You switch tools when you want to.'],
      ],
    },
    suite: {
      titre: "Let's build what comes next.",
      texte: "Funders, partners, users: let's talk about the products and the growth of the workshop.",
      parler: "Let's talk",
      contribuer: 'Contribute',
      to: '/en/pot',
      hash: 'chip-in',
    },
  },
} as const

const cadre = 'mx-auto w-full max-w-7xl px-6'
const bande = `${cadre} py-16 sm:py-24`
const bouton = 'inline-flex min-h-12 w-fit items-center px-6 font-semibold'
const lien = 'inline-flex min-h-11 w-fit items-center font-semibold underline decoration-2 underline-offset-8'
const rubrique = 'text-sm font-semibold tracking-widest uppercase'

function Carte({ nom, url, t, children }: {
  nom: string
  url?: string
  t: { statut: string; accroche: string; texte: string; lien: string; legende: string }
  children: ReactNode
}) {
  return (
    <article id={nom.toLowerCase()} className="flex scroll-mt-6 flex-col border border-text/20 p-6 sm:p-8">
      <p className={`mb-5 w-fit border border-text/20 px-3 py-1.5 text-sm font-semibold ${url ? 'bg-warm' : ''}`}>{t.statut}</p>
      <h3 className="display-lg">{nom}</h3>
      <p className="mt-4 text-2xl leading-tight font-bold">{t.accroche}</p>
      <p className="mt-3 mb-7 text-text/80">{t.texte}</p>
      <div className="grow border border-text/15 bg-warm/60 p-4 sm:p-5">
        {children}
        <p className="mt-4 text-sm text-text/75">{t.legende}</p>
      </div>
      {url ? (
        <a href={url} className={`${lien} mt-5`}>{t.lien}</a>
      ) : (
        <p className="mt-5 flex min-h-11 items-center font-semibold text-text/75">{t.lien}</p>
      )}
    </article>
  )
}

function Drapeau() {
  return (
    <svg viewBox="0 0 3 2" aria-hidden className="h-3.5 w-5 shrink-0">
      <path fill="#fff" d="M0 0h3v2H0z" />
      <path fill="#000091" d="M0 0h1v2H0z" />
      <path fill="#e1000f" d="M2 0h1v2H2z" />
    </svg>
  )
}

type TextesEcosysteme = {
  titre: string
  alliag: string
  messag: string
  buul: string
  socle: string
  detail: string
  france: string
}

function Ecosysteme({ t }: { t: TextesEcosysteme }) {
  return (
    <div className="bg-text p-5 text-bg sm:p-8">
      <p className={`${rubrique} text-bg/80`}>{t.titre}</p>
      <a href="#alliag" className="mt-6 flex items-center justify-between gap-4 bg-peach p-5 text-text hover:bg-bg sm:p-6">
        <span>
          <span className="block text-3xl font-bold">Alliag</span>
          <span className="mt-2 block">{t.alliag}</span>
        </span>
        <img src="/images/apps/alliag.svg" alt="" width={56} height={56} className="size-14 shrink-0" />
      </a>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {([['Messag', t.messag], ['Buul', t.buul]] as const).map(([nom, role]) => (
          <a key={nom} href={`#${nom.toLowerCase()}`} className={`border bg-accent-secondary ${nom === 'Buul' ? 'border-dashed border-bg/50' : 'border-bg/25'} p-4 hover:bg-accent-primary sm:p-5`}>
            <span className="block text-2xl font-bold">{nom}</span>
            <span className="mt-1 block text-sm sm:text-base">{role}</span>
          </a>
        ))}
      </div>
      <span aria-hidden className="mx-auto block h-7 w-0.5 bg-peach" />
      <a href="#socle" className="block border border-bg/40 p-5 text-center hover:border-peach">
        <span className="block text-lg font-semibold">{t.socle}</span>
        <span className="mt-1 block text-sm text-bg/80">{t.detail}</span>
      </a>
      <div className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2.5">
          <Drapeau />
          {t.france}
        </span>
        <span className="font-semibold">OVHcloud · Scaleway</span>
      </div>
    </div>
  )
}

export function Accueil({ locale }: { locale: Locale }) {
  const t = textes[locale]
  return (
    <div>
      <section className={`${cadre} grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[6fr_5fr] lg:gap-16`}>
        <div>
          <p className={`${rubrique} text-text/75`}>{t.rubrique}</p>
          <h1 className="display-xl mt-4">
            {t.titre[0]} <span className="text-accent-primary">{t.titre[1]}</span>
          </h1>
          <p className="chapeau mt-7">{t.chapeau}</p>
          <p className="mt-5 text-text/80">{t.ambition}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href="#applications" className={`${bouton} bg-peach text-text hover:bg-peach/80`}>{t.decouvrir}</a>
            <a href="#souverainete" className={lien}>{t.demarche}</a>
          </div>
        </div>
        <Ecosysteme t={t.ecosysteme} />
      </section>

      <div className="border-y border-text/20">
        <ul className={`${cadre} grid gap-x-8 gap-y-3 py-6 font-semibold sm:grid-cols-2 lg:grid-cols-4`}>
          {t.reperes.map((repere) => (
            <li key={repere} className="flex items-center gap-3">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent-primary" />
              {repere}
            </li>
          ))}
        </ul>
      </div>

      <section id="applications" className="scroll-mt-6">
        <div className={bande}>
          <p className={`${rubrique} text-text/75`}>{t.applications.rubrique}</p>
          <div className="mt-3 grid items-end gap-6 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <h2 className="display-lg">{t.applications.titre}</h2>
            <p className="text-text/80">{t.applications.texte}</p>
          </div>

          <article
            id="alliag"
            className="mt-10 grid scroll-mt-6 items-center gap-10 border border-text/15 bg-warm p-5 sm:p-8 lg:grid-cols-[5fr_8fr] lg:gap-12"
          >
            <div>
              <p className="w-fit border border-text/20 bg-bg px-3 py-1.5 text-sm font-semibold">{t.alliag.statut}</p>
              <h3 className="display-lg mt-5">Alliag</h3>
              <p className="mt-4 text-2xl leading-tight font-bold">{t.alliag.accroche}</p>
              <p className="mt-4 text-text/80">{t.alliag.texte}</p>
              <p className="mt-4 text-sm font-semibold">{t.alliag.acces}</p>
              <a href="https://alliag.fr" className={`${bouton} mt-7 bg-text text-bg hover:bg-accent-primary`}>{t.alliag.lien}</a>
            </div>
            <AlliagDemo locale={locale} />
          </article>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <Carte nom="Messag" url="https://messag.eco" t={t.messag}>
              <p className="font-semibold">{t.messag.boite}</p>
              <ul className="mt-2">
                {t.messag.messages.map(([logo, fournisseur, nom, objet]) => (
                  <li key={logo} className="flex items-center gap-3 border-b border-text/15 py-2.5">
                    <img src={`/images/boites/${logo}.png`} alt="" width={36} height={36} loading="lazy" className="size-9 shrink-0 object-contain" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{nom}</span>
                      <span className="block text-text/80">{objet}</span>
                    </span>
                    <span className="shrink-0 text-sm text-text/75">{fournisseur}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-2.5 font-semibold">
                <Drapeau />
                {t.messag.cloud}
              </p>
            </Carte>
            <Carte nom="Buul" t={t.buul}>
              <p className="flex items-center gap-3 border border-text/20 bg-bg px-4 py-2.5">
                <Icone nom="loupe" />
                {t.buul.recherche}
              </p>
              <ul className="mt-2">
                {t.buul.resultats.map(([nom, detail]) => (
                  <li key={nom} className="border-b border-text/15 py-2.5">
                    <span className="block font-semibold">{nom}</span>
                    <span className="block text-text/80">{detail}</span>
                  </li>
                ))}
              </ul>
            </Carte>
          </div>
          <Link to={t.applications.to} className={`${lien} mt-8`}>{t.applications.lien}</Link>
        </div>
      </section>

      <section id="souverainete" className="scroll-mt-6 border-t border-text/20">
        <div className={`${bande} grid items-start gap-8 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <p className={`${rubrique} text-text/75`}>{t.engagement.rubrique}</p>
            <h2 className="display-lg mt-3">{t.engagement.titre}</h2>
            <p className="mt-6 text-text/80">{t.engagement.texte}</p>
          </div>
          <dl className="border-t border-text/20">
            {t.engagement.points.map(([nom, detail]) => (
              <div key={nom} className="grid gap-x-8 gap-y-1 border-b border-text/20 py-6 sm:grid-cols-[3fr_9fr]">
                <dt className="font-semibold">{nom}</dt>
                <dd className="text-text/80">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="socle" className="scroll-mt-6 bg-text text-bg">
        <div className={`${bande} grid items-start gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <p className={`${rubrique} text-bg/75`}>{t.socle.rubrique}</p>
            <h2 className="display-lg mt-3">{t.socle.titre}</h2>
            <p className="mt-6 text-bg/80">{t.socle.ouvert}</p>
            <a href={GITHUB} className={`${bouton} mt-7 bg-peach text-text hover:bg-bg`}>{t.socle.lien}</a>
          </div>
          <ul className="border-t border-bg/20">
            {t.socle.depots.map(([nom, role, licence]) => (
              <li key={nom} className="border-b border-bg/20">
                <a
                  href={`${GITHUB}/${nom}`}
                  className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-4 hover:underline sm:grid-cols-[7rem_1fr_auto]"
                >
                  <span className="font-semibold">{nom}</span>
                  <span className="order-last col-span-2 text-bg/80 sm:order-none sm:col-span-1">{role}</span>
                  <span className="text-sm text-peach">{licence}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="soutenir" className={`${cadre} scroll-mt-6 pt-16 sm:pt-24`}>
        <div className="flex flex-wrap items-center justify-between gap-8 bg-peach/50 p-6 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="display-lg">{t.suite.titre}</h2>
            <p className="mt-4">{t.suite.texte}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={t.contact} className={`${bouton} bg-text text-bg hover:bg-accent-primary`}>{t.suite.parler}</Link>
            <Link to={t.suite.to} hash={t.suite.hash} className={lien}>{t.suite.contribuer}</Link>
          </div>
        </div>
      </section>

      <section className={bande}>
        <div className="max-w-3xl">
          <Inscription />
        </div>
      </section>
    </div>
  )
}
