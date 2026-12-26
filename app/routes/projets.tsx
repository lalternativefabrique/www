import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/projets')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 })
  },
})
