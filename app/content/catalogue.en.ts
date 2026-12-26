import type { Application, Statut } from './catalogue'

export const statutEn: Record<Statut, string> = {
  Disponible: 'Available',
  Bêta: 'Beta',
  'Disponible sur invitation': 'Available by invitation',
  'En développement': 'In development',
  Bientôt: 'Coming soon',
}

export const applicationsEn: Application[] = [
  {
    name: 'Epingl',
    statut: 'Disponible sur invitation',
    url: 'https://epingl.fr',
    resume: "The digital workspace.",
    tagline: "All your work, in one place.",
    detail:
      "Epingl brings together your mail, calendar, documents and notes. An email becomes a note, then a task. A saved site is summarised, then shared. And when you write, you get help.",
    pour: "Individuals, independents and teams",
    accent: 'primary',
  },
  {
    name: 'Messag',
    icone: '/images/apps/messag.png',
    statut: 'Disponible',
    url: 'https://messag.eco',
    resume: 'Mail, calendar and contacts, on desktop and mobile.',
    tagline: 'All your mailboxes in one place.',
    detail:
      'Mail, calendar and contacts in one application, on desktop and mobile. Remote images stay blocked until you allow them: opening a message does not tell its sender.',
    pour: 'Anyone who wants to read their mail without being tracked',
    accent: 'paper',
  },
  {
    name: 'Buul',
    statut: 'En développement',
    resume: "Local search and independent media.",
    tagline: "Find a shop, opening hours, news.",
    detail:
      "A search engine in development, designed around local shops, culture and independent media.",
    pour: "Everyone",
    accent: 'warm',
  },
  {
    name: 'Epingl Agents',
    statut: 'Bientôt',
    resume: 'Agents for your team.',
    tagline: 'Your agents, declared and kept on your side.',
    detail:
      'Epingl for businesses: you declare an agent, its tools and its keys, and it runs.',
    pour: 'Companies and teams that want their own agents',
    accent: 'secondary',
  },
]
