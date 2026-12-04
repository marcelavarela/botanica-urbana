import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

export default function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, esAdmin, cargando } = useAuth()
  const location = useLocation()

  if (cargando) return <p>Cargando...</p>
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location }} />
  if (soloAdmin && !esAdmin) return <Navigate to="/" replace />

  return children
}