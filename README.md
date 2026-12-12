# Mates Argentinos

Tienda online (e-commerce) de mates, bombillas, yerbas y termos, desarrollada con React como proyecto final del curso de React JS. El catálogo y las órdenes de compra se guardan en Cloud Firestore, y los usuarios se registran e inician sesión con Firebase Authentication.

## Tecnologías utilizadas

- React 19
- Vite
- React Router
- Firebase (Cloud Firestore y Firebase Authentication)
- JavaScript
- Node.js
- Git y GitHub

## Cómo ejecutar el proyecto

1. Clonar este repositorio y abrir una terminal dentro de la carpeta del proyecto.
2. Instalar las dependencias:

```
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto (copiando `.env.example`) y completarlo con los datos de la app web de tu proyecto de Firebase (ver "Variables de entorno").
4. Cargar el catálogo en Firestore (solo la primera vez, ver "Carga inicial de productos"):

```
npm run seed
```

5. Iniciar la aplicación:

```
npm run dev
```

6. Abrir en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Componentes

Todos los componentes viven en `src/components`:

- **Navbar**: barra de navegación con el nombre de la tienda, las categorías de productos (Mates, Bombillas, Yerbas y Termos) y el CartWidget.
- **CartWidget**: ícono de carrito que muestra la cantidad real de productos agregados (ver "Carrito de compras").
- **ItemListContainer**: contenedor de la sección principal. Recibe un mensaje de bienvenida mediante la prop `greeting` y lo muestra en pantalla.

## Listado dinámico de productos

> Esta sección describe la versión con datos simulados. Desde la integración con Firebase, los productos se leen de Firestore (ver "Firebase").

Los productos no están escritos a mano en los componentes: se obtienen de forma asíncrona.

- **Simulación de la API**: en `src/mock/asyncMock.js` está el array de productos y la función `getProducts`, que devuelve una Promise. Con `setTimeout` la promesa se resuelve a los 2 segundos, simulando el tiempo de respuesta de una base de datos.
- **ItemListContainer**: guarda los productos en el estado `items` (`useState`) y los pide con `useEffect` y `async/await` una sola vez, cuando el componente se monta. Mientras espera muestra "Cargando productos...".
- **ItemList**: recibe los productos por props y los recorre con `.map()`, usando el `id` de cada producto como `key`.
- **Item**: muestra la tarjeta de un producto (imagen, nombre, descripción, precio y stock).

## Detalle de producto

> Esta sección también describe la versión con datos simulados. Hoy `getProductById` está en `src/services/products.js` y lee de Firestore.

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
| `/checkout` | Formulario de compra, solo para usuarios autenticados (Checkout) |
| `/login` | Inicio de sesión (AuthForm) |
| `/register` | Registro de usuario (AuthForm) |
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

> Nota: el carrito vive en memoria, así que al recargar la página se vacía. Lo que queda guardado en Firebase son las órdenes de compra.

## Firebase

### Variables de entorno

La configuración de Firebase se lee desde un archivo `.env`, que **no se sube a GitHub** (está en `.gitignore`). En el repositorio está `.env.example` con los nombres de las variables:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Los valores salen de la consola de Firebase: Configuración del proyecto → Tus apps → app web.

### Configuración (`src/firebase/config.js`)

Inicializa Firebase con las variables de entorno y exporta:

- `db`: la instancia de Cloud Firestore.
- `auth`: la instancia de Firebase Authentication.

La lógica de Firebase está separada de los componentes visuales: los componentes llaman a funciones de `src/services/` y a los contextos, nunca a Firestore directamente.

### Colecciones de Firestore

**`products`**: el catálogo. El id de cada documento lo genera Firestore y se agrega al objeto que usa React.

```json
{
  "name": "Mate Imperial de Cuero",
  "description": "Mate imperial forrado en cuero con virola de alpaca.",
  "price": 18500,
  "img": "https://placehold.co/300x200?text=Mate+Imperial",
  "category": "mates",
  "stock": 10
}
```

**`orders`**: las órdenes de compra. Se crean con `addDoc()` al confirmar el checkout.

```json
{
  "userId": "uid del usuario autenticado",
  "userEmail": "comprador@mail.com",
  "buyer": {
    "name": "Juan Pérez",
    "phone": "11 5555-5555",
    "address": "Av. Siempreviva 742",
    "city": "Buenos Aires",
    "notes": "Timbre 2B"
  },
  "items": [
    { "id": "abc123", "name": "Bombilla Pico de Loro", "price": 6500, "quantity": 2 }
  ],
  "total": 13000,
  "createdAt": "serverTimestamp()"
}
```

### Carga inicial de productos

Los productos de ejemplo están en `scripts/products.json`. El script `scripts/seedProducts.js` los sube a la colección `products`:

```
npm run seed
```

Se corre una sola vez, con la base de datos todavía en modo de prueba (antes de publicar las reglas de seguridad). Si se corre dos veces, los productos se duplican.

### Servicios (`src/services/`)

- `products.js`
  - `getProducts(categoryId)`: si hay categoría, filtra desde Firebase con `query` y `where("category", "==", categoryId)`. Si no, trae toda la colección con `getDocs`.
  - `getProductById(id)`: trae un solo producto con `doc()` y `getDoc()`. Devuelve `null` si no existe.
- `orders.js`
  - `createOrder({ user, buyer, cart, total })`: arma la orden y la guarda en `orders` con `addDoc()` y `serverTimestamp()`. Devuelve el id generado.

`ItemListContainer` e `ItemDetailContainer` usan estos servicios con `async/await` y `try/catch`, y muestran mensajes de carga y de error.

### Autenticación (`AuthContext`)

`src/context/AuthContext.jsx` envuelve toda la app (en `main.jsx`) y expone:

- `user`: el usuario actual (o `null`).
- `loading`: `true` mientras Firebase revisa si ya había una sesión iniciada.
- `register(email, password)`, `login(email, password)` y `logout()`.

La sesión se mantiene al recargar la página gracias a `onAuthStateChanged`, que actualiza `user` cada vez que alguien inicia o cierra sesión. Al cerrar sesión, el observador pone `user` en `null` y la interfaz deja de mostrar los datos del usuario.

- **AuthForm**: un solo componente para `/login` y `/register` (según la prop `mode`). Muestra los errores de Firebase traducidos al español (`src/firebase/authErrors.js`).
- **Navbar**: con sesión iniciada muestra el email del usuario y el botón "Cerrar sesión"; sin sesión, un link "Ingresar".

### Checkout protegido

- **ProtectedRoute**: si no hay usuario, redirige a `/login` y, después de iniciar sesión, lo devuelve al checkout.
- **Checkout** (`/checkout`):
  - Si el carrito está vacío, redirige a `/cart`.
  - Muestra el resumen de la compra y un formulario de entrega (nombre y apellido, teléfono, dirección, ciudad e información adicional).
  - Valida los campos obligatorios antes de generar la orden.
  - Al confirmar, crea la orden en Firestore, muestra su ID y recién ahí vacía el carrito. Si hay un error, lo informa y el carrito no se vacía.

### Reglas de seguridad

Las reglas están en `firestore.rules` y se publican desde la consola de Firebase (Firestore → Reglas):

- `products`: cualquiera puede leer; nadie puede escribir desde la app.
- `orders`: solo un usuario autenticado puede crear una orden, y solo a su propio nombre (`userId` igual a su uid). Cada usuario puede leer solo sus órdenes. No se pueden modificar ni borrar.
