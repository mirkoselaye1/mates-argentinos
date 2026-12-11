import { Link } from "react-router-dom"

function Item({ product }) {
  return (
    <article className="item-card">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="item-category">{product.category}</p>
      <p className="item-price">${product.price.toLocaleString("es-AR")}</p>
      <Link to={`/item/${product.id}`} className="item-link">
        Ver detalle
      </Link>
    </article>
  )
}

export default Item