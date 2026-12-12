import { createContext, useContext, useState } from "react"

export const CartContext = createContext()

// Custom hook para no repetir useContext(CartContext) en cada componente
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  // Agrega un producto. Si ya está, suma la cantidad (sin duplicar el objeto).
  const addItem = (item, quantity) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === item.id)
      if (exists) {
        // update inmutable: .map() devuelve un array nuevo con el item reemplazado
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        )
      }
      // agrego copiando el array anterior y el producto
      return [...prev, { ...item, quantity }]
    })
  }

  // .filter() devuelve un array nuevo sin el producto
  const removeItem = (itemId) => {
    setCart((prev) => prev.filter((p) => p.id !== itemId))
  }

  const clear = () => setCart([])

  const isInCart = (id) => cart.some((p) => p.id === id)

  // Cuántas unidades de un producto ya hay en el carrito (0 si no está)
  const getQuantity = (id) => cart.find((p) => p.id === id)?.quantity ?? 0

  const totalItems = cart.reduce((acc, p) => acc + p.quantity, 0)
  const totalPrice = cart.reduce((acc, p) => acc + p.price * p.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clear,
        isInCart,
        getQuantity,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
