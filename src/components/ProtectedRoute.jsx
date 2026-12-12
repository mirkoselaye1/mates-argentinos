import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

// Solo deja ver la ruta si hay un usuario autenticado.
// Si no, lo manda al login y recuerda a dónde quería ir.
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <p className="loading">Verificando sesión...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}

export default ProtectedRoute
