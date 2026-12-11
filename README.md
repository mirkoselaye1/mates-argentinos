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
- **CartWidget**: ícono de carrito con un número que representa la cantidad de productos (por ahora fijo).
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
- **ItemDetailContainer**: ejecuta `getProductById` dentro de un `useEffect`, guarda el producto en un estado y se lo pasa a `ItemDetail` por props. Por ahora busca siempre el producto con `id` 1; más adelante el id vendrá de la URL con React Router.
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
| `*` | Página 404 (NotFound) |

- **BrowserRouter** envuelve la aplicación en `App.jsx`.
- **Layout** es la ruta padre: muestra el `Navbar` y el `Footer` en todas las páginas y usa `<Outlet />` para dibujar la página que corresponda (rutas anidadas).
- **ItemListContainer** lee la categoría con `useParams` y filtra los productos. Su `useEffect` depende de `categoryId`, así que el listado se actualiza solo cuando cambia la URL.
- **ItemDetailContainer** lee el `id` con `useParams`, lo convierte a número y busca el producto con `getProductById`. Si no existe, muestra "Producto no encontrado".
- **Item** tiene un `Link` a `/item/:id`, y el **Navbar** usa `Link` y `NavLink` para navegar sin recargar la página.
- **NotFound** se muestra para cualquier URL que no exista.