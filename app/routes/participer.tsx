import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/participer')({
  beforeLoad: () => {
    throw redirect({ to: '/pot', statusCode: 301 })
  },
})
