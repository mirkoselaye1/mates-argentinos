import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore"
import { db } from "../firebase/config"

const productsRef = collection(db, "products")

// Trae todos los productos, o solo los de una categoría (filtrando en Firebase)
export async function getProducts(categoryId) {
  const productsQuery = categoryId
    ? query(productsRef, where("category", "==", categoryId))
    : productsRef

  const snapshot = await getDocs(productsQuery)
  // El id del documento de Firestore se agrega al objeto que usa React
  return snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
}

// Trae un único producto por su id. Devuelve null si no existe.
export async function getProductById(productId) {
  const snapshot = await getDoc(doc(db, "products", productId))
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null
}
