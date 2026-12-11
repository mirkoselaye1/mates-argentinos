import ItemCount from "./ItemCount"

function ItemDetail({ product }) {
  return (
    <section className="item-detail">
      <img src={product.img} alt={product.name} />
      <div className="item-detail-info">
        <p className="item-detail-category">{product.category}</p>
        <h2>{product.name}</h2>
        <p className="item-detail-description">{product.description}</p>
        <p className="item-detail-price">${product.price.toLocaleString("es-AR")}</p>
        <p className="item-detail-stock">Stock disponible: {product.stock} unidades</p>
        <ItemCount stock={product.stock} />
      </div>
    </section>
  )
}

export default ItemDetail