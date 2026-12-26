const traces: Record<string, string> = {
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  note: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5',
  tache: 'M4 4h16v16H4zM8 12l3 3 5-6',
  web: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18',
  synthese: 'M4 6h16M4 11h11M4 16h7M17 14v6M14 17h6',
  partage: 'M12 15V4M8 8l4-4 4 4M5 12v8h14v-8',
  assistant: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',
  agenda: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  dossier: 'M3 6h6l2 2h10v11H3z',
  loupe: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',
  cible: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8',
  formulaire: 'M6 4h12v17H6zM9 9h6M9 13h6M9 17h3',
  personnes: 'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M3 20c0-4 3-6 6-6s6 2 6 6M16 6a3 3 0 0 1 0 5M18 14c2 1 3 3 3 6',
  crayon: 'M4 20l1-5L16 4l4 4L9 19z',
  annonce: 'M4 10v4h3l8 5V5l-8 5zM18 9c1 2 1 4 0 6',
  mallette: 'M3 8h18v12H3zM9 8V4h6v4M3 13h18',
  graphique: 'M4 20h16M7 16v-5M12 16V6M17 16V9',
  reseau: 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4M18 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4M10 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4M8 6l8 3M7 8l2 8M17 11l-6 6',
}

export function Icone({ nom, className = '' }: { nom: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`size-6 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={traces[nom]} />
    </svg>
  )
}
