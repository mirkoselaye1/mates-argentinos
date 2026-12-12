import { useState } from "react"
import { Link, Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"
import { createOrder } from "../services/orders"

const formatPrice = (value) => `$${value.toLocaleString("es-AR")}`

const initialForm = { name: "", phone: "", address: "", city: "", notes: "" }

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = "Ingresá tu nombre y apellido."
  if (!/^[0-9+\-\s()]{8,}$/.test(form.phone.trim())) errors.phone = "Ingresá un teléfono válido."
  if (form.address.trim().length < 5) errors.address = "Ingresá tu dirección."
  if (form.city.trim().length < 2) errors.city = "Ingresá tu ciudad."
  return errors
}

function Checkout() {
  const { user } = useAuth()
  const { cart, totalPrice, clear } = useCart()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [orderError, setOrderError] = useState(null)
  const [orderId, setOrderId] = useState(null)

  // Compra confirmada: muestro el id de la orden
  if (orderId) {
    return (
      <main className="cart cart-empty">
        <h1>¡Gracias por tu compra! 🧉</h1>
        <p>Tu orden fue registrada correctamente.</p>
        <p className="order-id">
          ID de la orden: <strong>{orderId}</strong>
        </p>
        <Link to="/" className="item-link">Volver a la tienda</Link>
      </main>
    )
  }

  // Sin productos no se puede generar una orden
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setOrderError(null)

    // Vuelvo a verificar todo antes de crear la orden
    const formErrors = validate(form)
    setErrors(formErrors)
    if (Object.keys(formErrors).length > 0) return
    if (!user || cart.length === 0) return

    setSubmitting(true)
    try {
      const buyer = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        notes: form.notes.trim(),
      }
      const id = await createOrder({ user, buyer, cart, total: totalPrice })
      setOrderId(id)
      clear() // el carrito se vacía SOLO si la orden se creó bien
    } catch (err) {
      console.error(err)
      setOrderError("No pudimos registrar tu orden. Intentá de nuevo.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="cart checkout">
      <h1>Finalizar compra</h1>

      <section className="checkout-summary">
        <h2>Resumen</h2>
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} x {item.quantity}
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="cart-total">Total: {formatPrice(totalPrice)}</p>
      </section>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <h2>Datos de entrega</h2>
        <p className="checkout-user">Comprando como {user.email}</p>

        <label>
          Nombre y apellido *
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>

        <label>
          Teléfono *
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </label>

        <label>
          Dirección *
          <input name="address" value={form.address} onChange={handleChange} />
          {errors.address && <span className="field-error">{errors.address}</span>}
        </label>

        <label>
          Ciudad *
          <input name="city" value={form.city} onChange={handleChange} />
          {errors.city && <span className="field-error">{errors.city}</span>}
        </label>

        <label>
          Información adicional
          <textarea name="notes" value={form.notes} onChange={handleChange} rows="3" />
        </label>

        {orderError && <p className="error-message">{orderError}</p>}

        <button type="submit" className="add-button" disabled={submitting}>
          {submitting ? "Generando orden..." : "Confirmar compra"}
        </button>
      </form>
    </main>
  )
}

export default Checkout
