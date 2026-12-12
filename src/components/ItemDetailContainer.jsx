import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { getProductById } from "../services/products"
import ItemDetail from "./ItemDetail"

function ItemDetailContainer() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      setError(null)
      try {
        // En Firestore los ids son strings, así que ya no se convierte a número
        const data = await getProductById(id)
        setProduct(data)
      } catch (err) {
        console.error(err)
        setError("No pudimos cargar el producto. Intentá de nuevo más tarde.")
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  if (loading) {
    return <p className="loading">Cargando producto...</p>
  }

  if (error) {
    return <p className="error-message">{error}</p>
  }

  if (!product) {
    return <p className="loading">Producto no encontrado</p>
  }

  return <ItemDetail product={product} />
}

export default ItemDetailContainer
