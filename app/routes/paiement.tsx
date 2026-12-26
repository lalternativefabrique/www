import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/paiement')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 })
  },
})
