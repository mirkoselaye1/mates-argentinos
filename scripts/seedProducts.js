// Carga inicial del catálogo en Firestore.
// Se corre UNA sola vez con: npm run seed
// (lee las credenciales del archivo .env)

import { readFile } from "node:fs/promises"
import { initializeApp } from "firebase/app"
import { getFirestore, collection, addDoc } from "firebase/firestore"

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

async function seed() {
  const file = new URL("./products.json", import.meta.url)
  const products = JSON.parse(await readFile(file, "utf-8"))
  const productsRef = collection(db, "products")

  for (const product of products) {
    const docRef = await addDoc(productsRef, product)
    console.log(`✔ ${product.name} (id: ${docRef.id})`)
  }

  console.log(`\nListo: se cargaron ${products.length} productos.`)
  process.exit(0)
}

seed().catch((error) => {
  console.error("Error al cargar los productos:", error.message)
  process.exit(1)
})
