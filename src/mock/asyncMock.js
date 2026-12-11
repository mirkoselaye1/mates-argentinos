export const products = [
  {
    id: 1,
    name: "Mate Imperial de Cuero",
    price: 18500,
    category: "mates",
    img: "https://placehold.co/300x200?text=Mate+Imperial",
    stock: 10,
    description: "Mate imperial forrado en cuero con virola de alpaca.",
  },
  {
    id: 2,
    name: "Mate Camionero de Calabaza",
    price: 12000,
    category: "mates",
    img: "https://placehold.co/300x200?text=Mate+Camionero",
    stock: 15,
    description: "Mate camionero de calabaza curada, ideal para el día a día.",
  },
  {
    id: 3,
    name: "Bombilla Pico de Loro",
    price: 6500,
    category: "bombillas",
    img: "https://placehold.co/300x200?text=Bombilla+Pico+de+Loro",
    stock: 30,
    description: "Bombilla de acero inoxidable con filtro desmontable.",
  },
  {
    id: 4,
    name: "Bombilla de Alpaca",
    price: 9800,
    category: "bombillas",
    img: "https://placehold.co/300x200?text=Bombilla+de+Alpaca",
    stock: 12,
    description: "Bombilla de alpaca con resorte, trabajada a mano.",
  },
  {
    id: 5,
    name: "Yerba Mate Suave 1kg",
    price: 5200,
    category: "yerbas",
    img: "https://placehold.co/300x200?text=Yerba+Suave",
    stock: 50,
    description: "Yerba mate de sabor suave, con palo y estacionamiento natural.",
  },
  {
    id: 6,
    name: "Termo de Acero 1 Litro",
    price: 38000,
    category: "termos",
    img: "https://placehold.co/300x200?text=Termo+Acero",
    stock: 8,
    description: "Termo de acero inoxidable que mantiene el agua caliente por 24 horas.",
  },
]

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products)
    }, 2000)
  })
}