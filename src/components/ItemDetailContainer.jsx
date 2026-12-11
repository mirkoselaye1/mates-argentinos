import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { getProductById } from "../services/getProductById"
import ItemDetail from "./ItemDetail"

function ItemDetailContainer() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { id } = useParams()

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      try {
        const data = await getProductById(Number(id))
        setProduct(data)
      } catch (error) {
        console.error(error)
        setProduct(null)
      }
      setLoading(false)
    }

    loadProduct()
  }, [id])

  if (loading) {
    return <p className="loading">Cargando producto...</p>
  }

  if (!product) {
    return <p className="loading">Producto no encontrado</p>
  }

  return <ItemDetail product={product} />
}

export default ItemDetailContainer