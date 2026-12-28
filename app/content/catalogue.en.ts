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
    name: 'Alliag',
    icone: '/images/apps/alliag.svg',
    statut: 'Disponible sur invitation',
    url: 'https://alliag.fr',
    resume: "The digital workspace.",
    tagline: "All your work, in one place.",
    detail:
      "Alliag is a browser that brings together your mail, calendar, notes, files and tasks. Google Docs, Notion and Slack open in it too, pinned to the dock. The assistant knows what you have open and asks for your approval before sending an email.",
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
    name: 'Alliag Agent',
    icone: '/images/apps/alliag.svg',
    statut: 'Disponible sur invitation',
    url: 'https://alliag.fr/agent',
    resume: 'Agents for your team.',
    tagline: 'Create your agents. Stay in control.',
    detail:
      'You give an agent a role, choose its model and try it, then your software calls it. Anything you have not granted is refused.',
    pour: 'Companies and teams that want their own agents',
    accent: 'secondary',
  },
]
