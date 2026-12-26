import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/couts')({
  beforeLoad: () => {
    throw redirect({ to: '/pot', statusCode: 301 })
  },
})
