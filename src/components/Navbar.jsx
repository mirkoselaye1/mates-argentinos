import { Link, NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import CartWidget from "./CartWidget"

function Navbar() {
  const { user, loading, logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error(error)
      alert("No se pudo cerrar la sesión. Intentá de nuevo.")
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🧉 Mates Argentinos
      </Link>
      <ul className="navbar-links">
        <li><NavLink to="/category/mates">Mates</NavLink></li>
        <li><NavLink to="/category/bombillas">Bombillas</NavLink></li>
        <li><NavLink to="/category/yerbas">Yerbas</NavLink></li>
        <li><NavLink to="/category/termos">Termos</NavLink></li>
      </ul>
      <div className="navbar-right">
        {!loading && (
          user ? (
            <div className="navbar-user">
              <span>{user.email}</span>
              <button onClick={handleLogout} className="logout-button">
                Cerrar sesión
              </button>
            </div>
          ) : (
            <Link to="/login" className="navbar-login">Ingresar</Link>
          )
        )}
        <CartWidget />
      </div>
    </nav>
  )
}

export default Navbar
