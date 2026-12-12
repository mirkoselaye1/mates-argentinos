import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { getAuthErrorMessage } from "../firebase/authErrors"

// Un solo formulario para las dos vistas: mode = "login" o "register"
function AuthForm({ mode }) {
  const isRegister = mode === "register"
  const { user, login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Si vino redirigido (por ejemplo desde /checkout), vuelve ahí después de entrar
  const redirectTo = location.state?.from ?? "/"

  // Si ya hay sesión iniciada, no tiene sentido mostrar el formulario
  if (user) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password) {
      setError("Completá el email y la contraseña.")
      return
    }

    setSubmitting(true)
    try {
      if (isRegister) {
        await register(email.trim(), password)
      } else {
        await login(email.trim(), password)
      }
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <main className="form-page">
      <h1>{isRegister ? "Crear cuenta" : "Iniciar sesión"}</h1>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isRegister ? "new-password" : "current-password"}
          />
        </label>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="add-button" disabled={submitting}>
          {submitting ? "Procesando..." : isRegister ? "Registrarme" : "Ingresar"}
        </button>
      </form>

      <p className="form-switch">
        {isRegister ? "¿Ya tenés cuenta? " : "¿No tenés cuenta? "}
        <Link to={isRegister ? "/login" : "/register"} state={location.state}>
          {isRegister ? "Iniciá sesión" : "Registrate"}
        </Link>
      </p>
    </main>
  )
}

export default AuthForm
