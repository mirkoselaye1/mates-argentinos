# Mates Argentinos

Tienda online (e-commerce) de mates argentinos, desarrollada con React como proyecto final del curso de React JS. Esta es la estructura base del proyecto, que se irá ampliando con productos, rutas, carrito de compras, checkout y conexión con Firebase.

## Tecnologías utilizadas

- React 19
- Vite
- JavaScript
- Node.js
- Git y GitHub

## Cómo ejecutar el proyecto

1. Descargar o clonar este repositorio.
2. Abrir una terminal dentro de la carpeta del proyecto.
3. Instalar las dependencias:

```
npm install
```

4. Iniciar la aplicación:

```
npm run dev
```

5. Abrir en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Componentes

Todos los componentes viven en `src/components`:

- **Navbar**: barra de navegación con el nombre de la tienda, las categorías de productos (Mates, Bombillas, Yerbas y Termos) y el CartWidget.
- **CartWidget**: ícono de carrito que muestra la cantidad real de productos agregados (ver "Carrito de compras").
- **ItemListContainer**: contenedor de la sección principal. Recibe un mensaje de bienvenida mediante la prop `greeting` y lo muestra en pantalla.

## Listado dinámico de productos

Los productos no están escritos a mano en los componentes: se obtienen de forma asíncrona.

- **Simulación de la API**: en `src/mock/asyncMock.js` está el array de productos y la función `getProducts`, que devuelve una Promise. Con `setTimeout` la promesa se resuelve a los 2 segundos, simulando el tiempo de respuesta de una base de datos.
- **ItemListContainer**: guarda los productos en el estado `items` (`useState`) y los pide con `useEffect` y `async/await` una sola vez, cuando el componente se monta. Mientras espera muestra "Cargando productos...".
- **ItemList**: recibe los productos por props y los recorre con `.map()`, usando el `id` de cada producto como `key`.
- **Item**: muestra la tarjeta de un producto (imagen, nombre, descripción, precio y stock).

## Detalle de producto

Se agregó la vista de detalle de un producto, con la misma separación de responsabilidades que el listado.

- **getProductById** (`src/services/getProductById.js`): recibe un `productId`, devuelve una Promise y, con `setTimeout`, simula una demora. Busca el producto por su `id` en el array de productos y lo resuelve; si no existe, rechaza la promesa con un error.
- **ItemDetailContainer**: ejecuta `getProductById` dentro de un `useEffect`, guarda el producto en un estado y se lo pasa a `ItemDetail` por props. El `id` del producto se toma de la URL con React Router (ver más abajo).
- **ItemDetail**: componente de presentación. Muestra imagen, categoría, nombre, descripción completa, precio y stock del producto.
- **ItemCount**: contador reutilizable que recibe el `stock` por props. No permite superar el stock ni bajar de cero.
- **Item**: la tarjeta del listado ahora muestra solo el resumen (imagen, nombre, categoría y precio).

## Navegación con React Router

Se agregó `react-router-dom` (instalado con `npm install react-router-dom`) para navegar entre páginas sin recargar el navegador.

| Ruta | Qué muestra |
| --- | --- |
| `/` | Todos los productos (ItemListContainer) |
| `/category/:categoryId` | Productos filtrados por categoría: mates, bombillas, yerbas o termos (ItemListContainer) |
| `/item/:id` | Detalle de un producto (ItemDetailContainer) |
| `/cart` | Carrito de compras (Cart) |
| `*` | Página 404 (NotFound) |

- **BrowserRouter** envuelve la aplicación en `App.jsx`.
- **Layout** es la ruta padre: muestra el `Navbar` y el `Footer` en todas las páginas y usa `<Outlet />` para dibujar la página que corresponda (rutas anidadas).
- **ItemListContainer** lee la categoría con `useParams` y filtra los productos. Su `useEffect` depende de `categoryId`, así que el listado se actualiza solo cuando cambia la URL.
- **ItemDetailContainer** lee el `id` con `useParams`, lo convierte a número y busca el producto con `getProductById`. Si no existe, muestra "Producto no encontrado".
- **Item** tiene un `Link` a `/item/:id`, y el **Navbar** usa `Link` y `NavLink` para navegar sin recargar la página.
- **NotFound** se muestra para cualquier URL que no exista.
## Carrito de compras (Context API)

El estado del carrito es global: vive en un Provider y cualquier componente lo puede leer sin pasar props (sin *prop drilling*).

- **CartContext** (`src/context/CartContext.jsx`): crea el contexto con `createContext` y exporta el custom hook `useCart()` (que usa `useContext` por dentro).
- **CartProvider**: guarda el estado `cart` (un array) y envuelve toda la app en `main.jsx`, así el carrito se mantiene al navegar entre rutas. Expone:
  - `addItem(item, quantity)`: si el producto ya está en el carrito, suma la cantidad con `.map()` en vez de duplicarlo; si no, lo agrega con `[...prev, { ...item, quantity }]`.
  - `removeItem(itemId)`: elimina un producto con `.filter()`.
  - `clear()`: vacía el carrito.
  - `isInCart(id)`: devuelve `true` o `false`.
  - `getQuantity(id)`, `totalItems` y `totalPrice`: datos calculados a partir del carrito.
  - Todas las actualizaciones son inmutables: siempre se crea un array nuevo, nunca se modifica el estado original.
- **ItemCount**: arranca en 1, no deja superar el stock ni bajar de 1, y al tocar "Agregar al carrito" le pasa la cantidad elegida a `ItemDetail` mediante la prop `onAdd`.
- **ItemDetail**: llama a `addItem` del contexto. Después de agregar, cambia el contador por los botones "Terminar mi compra" (va a `/cart`) y "Seguir comprando". El stock disponible descuenta lo que ya está en el carrito.
- **CartWidget**: muestra la suma de todas las cantidades en un círculo y lleva a `/cart`. Si el carrito está vacío, no muestra el número.
- **Cart** (`/cart`): con el carrito vacío muestra un mensaje y un link para volver al catálogo. Con productos, muestra una tabla con nombre, cantidad, precio unitario, subtotal y botón para eliminar cada uno, el total de la compra, un botón "Vaciar carrito" y un botón "Finalizar compra" (por ahora es un placeholder; el checkout se hace en la próxima entrega).

> Nota: como el carrito vive en memoria, al recargar la página se vacía. Es el comportamiento normal del estado de React; la persistencia llega con Firebase.
