import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { getProducts } from "../mock/asyncMock"
import ItemList from "./ItemList"

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const { categoryId } = useParams()

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      const data = await getProducts()
      const filtered = categoryId
        ? data.filter((product) => product.category === categoryId)
        : data
      setItems(filtered)
      setLoading(false)
    }

    loadProducts()
  }, [categoryId])

  return (
    <main className="item-list-container">
      <h1>{greeting}</h1>
      {loading ? <p>Cargando productos...</p> : <ItemList items={items} />}
    </main>
  )
}

export default ItemListContainer