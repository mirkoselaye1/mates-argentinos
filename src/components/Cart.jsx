import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

const formatPrice = (value) => `$${value.toLocaleString("es-AR")}`

function Cart() {
  const { cart, removeItem, clear, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <main className="cart cart-empty">
        <h1>Tu carrito está vacío 🧉</h1>
        <p>Todavía no agregaste nada. ¡Hay mates esperándote!</p>
        <Link to="/" className="item-link">Ver productos</Link>
      </main>
    )
  }

  return (
    <main className="cart">
      <h1>Tu carrito</h1>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio unitario</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{formatPrice(item.price)}</td>
              <td>{formatPrice(item.price * item.quantity)}</td>
              <td>
                <button className="remove-button" onClick={() => removeItem(item.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="cart-total">Total: {formatPrice(totalPrice)}</p>

      <div className="cart-actions">
        <button className="clear-button" onClick={clear}>Vaciar carrito</button>
        <button
          className="add-button"
          onClick={() => alert("El checkout llega en la próxima entrega 😉")}
        >
          Finalizar compra
        </button>
      </div>
    </main>
  )
}

export default Cart
