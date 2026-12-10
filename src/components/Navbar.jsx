import CartWidget from "./CartWidget"

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-brand">🧉 Mates Argentinos</h2>
      <ul className="navbar-links">
        <li><a href="#">Mates</a></li>
        <li><a href="#">Bombillas</a></li>
        <li><a href="#">Yerbas</a></li>
        <li><a href="#">Termos</a></li>
      </ul>
      <CartWidget />
    </nav>
  )
}

export default Navbar