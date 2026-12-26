import type { ComponentType } from 'react'
import { EpinglParcours } from '@/components/EpinglParcours'
import type { Locale } from '@/lib/i18n'
import { CortextAdapterDemo } from './CortextAdapterDemo'
import { MessagInboxDemo } from './MessagInboxDemo'

export const demos: Record<string, ComponentType<{ locale: Locale }>> = {
  Epingl: EpinglParcours,
  Messag: MessagInboxDemo,
  'Epingl Agents': CortextAdapterDemo,
}
