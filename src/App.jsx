import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import ItemListContainer from "./components/ItemListContainer"
import ItemDetailContainer from "./components/ItemDetailContainer"
import Cart from "./components/Cart"
import Checkout from "./components/Checkout"
import AuthForm from "./components/AuthForm"
import ProtectedRoute from "./components/ProtectedRoute"
import NotFound from "./components/NotFound"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={<ItemListContainer greeting="¡Bienvenidos a Mates Argentinos!" />}
          />
          <Route
            path="category/:categoryId"
            element={<ItemListContainer greeting="Nuestros productos" />}
          />
          <Route path="item/:id" element={<ItemDetailContainer />} />
          <Route path="cart" element={<Cart />} />
          <Route
            path="checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route path="login" element={<AuthForm mode="login" key="login" />} />
          <Route path="register" element={<AuthForm mode="register" key="register" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
