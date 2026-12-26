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
    name: 'Epingl',
    statut: 'Disponible sur invitation',
    url: 'https://epingl.fr',
    resume: "L'espace de travail numérique.",
    tagline: "Tout votre travail, au même endroit.",
    detail:
      "Epingl réunit vos mails, votre agenda, vos documents et vos notes. Un mail devient une note, puis une tâche. Un site gardé se résume, puis se partage. Et pour écrire, vous avez de l'aide.",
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
    name: 'Epingl Agents',
    statut: 'Bientôt',
    resume: 'Des agents pour son équipe.',
    tagline: 'Vos agents, déclarés et gardés chez vous.',
    detail:
      "La version d'Epingl pour les entreprises : vous déclarez un agent, ses outils et ses clés, et il tourne.",
    pour: 'Entreprises et équipes qui veulent leurs propres agents',
    accent: 'secondary',
  },
]

export function ancreApplication(nom: string) {
  return nom.toLowerCase().replace(/[^a-z0-9]/g, '')
}
