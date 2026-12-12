import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import ItemCount from "./ItemCount"

function ItemDetail({ product }) {
  const { addItem, getQuantity } = useCart()
  const [added, setAdded] = useState(false)

  // Si ya hay unidades en el carrito, no dejo superar el stock total
  const availableStock = product.stock - getQuantity(product.id)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAdded(true)
  }

  return (
    <section className="item-detail">
      <img src={product.img} alt={product.name} />
      <div className="item-detail-info">
        <p className="item-detail-category">{product.category}</p>
        <h2>{product.name}</h2>
        <p className="item-detail-description">{product.description}</p>
        <p className="item-detail-price">${product.price.toLocaleString("es-AR")}</p>
        <p className="item-detail-stock">Stock disponible: {availableStock} unidades</p>

        {added ? (
          <div className="item-detail-actions">
            <Link to="/cart" className="item-link">Terminar mi compra</Link>
            <Link to="/" className="item-link secondary">Seguir comprando</Link>
          </div>
        ) : (
          <ItemCount stock={availableStock} onAdd={handleAdd} />
        )}
      </div>
    </section>
  )
}

export default ItemDetail
