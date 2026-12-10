import { useState, useEffect } from "react"
import { getProducts } from "../mock/asyncMock"
import ItemList from "./ItemList"

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts()
      setItems(data)
    }

    loadProducts()
  }, [])

  return (
    <main className="item-list-container">
      <h1>{greeting}</h1>
      {items.length === 0 ? (
        <p>Cargando productos...</p>
      ) : (
        <ItemList items={items} />
      )}
    </main>
  )
}

export default ItemListContainer