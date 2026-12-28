import type { ComponentType } from 'react'
import { AlliagDemo } from '@/components/AlliagDemo'
import type { Locale } from '@/lib/i18n'
import { CortextAdapterDemo } from './CortextAdapterDemo'
import { MessagInboxDemo } from './MessagInboxDemo'

export const demos: Record<string, ComponentType<{ locale: Locale }>> = {
  Alliag: AlliagDemo,
  Messag: MessagInboxDemo,
  'Alliag Agent': CortextAdapterDemo,
}
