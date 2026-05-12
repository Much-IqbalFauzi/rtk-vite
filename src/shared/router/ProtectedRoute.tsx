import { Navigate } from 'react-router-dom'

import { useAppSelector } from '../../app/hooks'

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated } = useAppSelector(
    state => state.auth
  )

  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  return children
}