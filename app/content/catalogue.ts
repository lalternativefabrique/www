export type Statut = 'Disponible' | 'Bêta' | 'Disponible sur invitation' | 'En développement' | 'Bientôt'

export type Application = {
  name: string
  icone?: string
  statut: Statut
  url?: string
  resume: string
  tagline: string
  detail: string
  pour: string
  prix?: string
  accent: 'primary' | 'secondary' | 'warm' | 'paper'
}

export const applications: Application[] = [
  {
    name: 'Alliag',
    icone: '/images/apps/alliag.svg',
    statut: 'Disponible sur invitation',
    url: 'https://alliag.fr',
    resume: "L'espace de travail numérique.",
    tagline: "Tout votre travail, au même endroit.",
    detail:
      "Alliag est un navigateur qui réunit vos mails, votre agenda, vos notes, vos fichiers et vos tâches. Google Docs, Notion et Slack s'y ouvrent aussi, épinglés dans le dock. L'assistant sait ce que vous avez ouvert et demande votre accord avant d'envoyer un mail.",
    pour: "Particuliers, indépendants et équipes",
    accent: 'primary',
  },
  {
    name: 'Messag',
    icone: '/images/apps/messag.png',
    statut: 'Disponible',
    url: 'https://messag.eco',
    resume: 'Mail, agenda et contacts, sur ordinateur et mobile.',
    tagline: 'Toutes vos boîtes mail au même endroit.',
    detail:
      "Mail, agenda et contacts dans une seule application, sur ordinateur et sur mobile. Les images distantes restent bloquées tant que vous ne les autorisez pas : ouvrir un message ne prévient pas son expéditeur.",
    pour: 'Toute personne qui veut lire son courrier sans être suivie',
    accent: 'paper',
  },
  {
    name: 'Buul',
    statut: 'En développement',
    resume: "La recherche locale et les médias indépendants.",
    tagline: "Trouver un commerce, un horaire, une actualité.",
    detail:
      "Un moteur de recherche en développement, pensé autour des commerces de proximité, de la culture et des médias indépendants.",
    pour: "Tout le monde",
    accent: 'warm',
  },
  {
    name: 'Alliag Agent',
    icone: '/images/apps/alliag.svg',
    statut: 'Disponible sur invitation',
    url: 'https://alliag.fr/agent',
    resume: 'Des agents pour son équipe.',
    tagline: 'Créez vos agents. Gardez la main.',
    detail:
      "Vous donnez un rôle à un agent, vous choisissez son modèle, vous l'essayez, puis vos logiciels l'appellent. Ce que vous ne lui avez pas accordé lui est refusé.",
    pour: 'Entreprises et équipes qui veulent leurs propres agents',
    accent: 'secondary',
  },
]

export function ancreApplication(nom: string) {
  return nom.toLowerCase().replace(/[^a-z0-9]/g, '')
}
