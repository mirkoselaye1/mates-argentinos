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