import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/coulisses')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 })
  },
})
