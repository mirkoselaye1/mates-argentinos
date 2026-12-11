import { useState, useEffect } from "react"
import { getProductById } from "../services/getProductById"
import ItemDetail from "./ItemDetail"

function ItemDetailContainer() {
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProductById(1)
        setProduct(data)
      } catch (error) {
        console.error(error)
      }
    }

    loadProduct()
  }, [])

  if (!product) {
    return <p className="loading">Cargando producto...</p>
  }

  return <ItemDetail product={product} />
}

export default ItemDetailContainer