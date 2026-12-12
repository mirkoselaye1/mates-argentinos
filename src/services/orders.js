import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { db } from "../firebase/config"

// Crea la orden en la colección "orders" y devuelve el id generado por Firebase
export async function createOrder({ user, buyer, cart, total }) {
  const order = {
    userId: user.uid,
    userEmail: user.email,
    buyer,
    items: cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    total,
    createdAt: serverTimestamp(),
  }

  const docRef = await addDoc(collection(db, "orders"), order)
  return docRef.id
}
