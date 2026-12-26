import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/en/take-part')({
  beforeLoad: () => {
    throw redirect({ to: '/en/pot', statusCode: 301 })
  },
})
