import { useState } from "react"

function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(stock > 0 ? initial : 0)

  const increase = () => {
    if (count < stock) {
      setCount(count + 1)
    }
  }

  const decrease = () => {
    if (count > 1) {
      setCount(count - 1)
    }
  }

  if (stock <= 0) {
    return <p className="item-count-empty">No hay más stock disponible</p>
  }

  return (
    <div className="item-count-wrapper">
      <div className="item-count">
        <button onClick={decrease} disabled={count <= 1}>-</button>
        <span>{count}</span>
        <button onClick={increase} disabled={count >= stock}>+</button>
      </div>
      <button className="add-button" onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
