import { Navigate, Outlet } from 'react-router-dom'
import { tokenStorage } from '@/shared/api/axiosClient'

export function ProtectedRoute() {
  const token = tokenStorage.getToken()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}