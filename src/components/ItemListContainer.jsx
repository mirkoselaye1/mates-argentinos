import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { getProducts } from "../services/products"
import ItemList from "./ItemList"

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { categoryId } = useParams()

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getProducts(categoryId)
        setItems(data)
      } catch (err) {
        console.error(err)
        setError("No pudimos cargar los productos. Intentá de nuevo más tarde.")
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [categoryId])

  const renderContent = () => {
    if (loading) return <p className="loading">Cargando productos...</p>
    if (error) return <p className="error-message">{error}</p>
    if (items.length === 0) return <p>No hay productos en esta categoría.</p>
    return <ItemList items={items} />
  }

  return (
    <main className="item-list-container">
      <h1>{greeting}</h1>
      {renderContent()}
    </main>
  )
}

export default ItemListContainer
