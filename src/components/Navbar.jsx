import { Link, NavLink } from "react-router-dom"
import CartWidget from "./CartWidget"

function Navbar() {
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
      <CartWidget />
    </nav>
  )
}

export default Navbar