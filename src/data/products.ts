export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: "all", name: "Todo" },
  { id: "camisetas", name: "Camisetas" },
  { id: "hoodies", name: "Hoodies" },
  { id: "accesorios", name: "Accesorios" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Camiseta Developer Pro",
    price: 80.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: "camisetas",
    description: "Camiseta 100% algodón para desarrolladores",
  },
  {
    id: "2",
    name: "Polo Frontend 2025",
    price: 50.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop",
    category: "camisetas",
    description: "Diseño exclusivo para frontenders",
  },
  {
    id: "3",
    name: "Hoodie Designer UX/UI",
    price: 120.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    category: "hoodies",
    description: "Hoodie premium para diseñadores",
  },
  {
    id: "4",
    name: "Gorra Tech Startup",
    price: 35.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
    category: "accesorios",
    description: "Gorra ajustable con bordado",
  },
  {
    id: "5",
    name: "Camiseta Backend Master",
    price: 55.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop",
    category: "camisetas",
    description: "Para los que dominan el servidor",
  },
  {
    id: "6",
    name: "Hoodie Full Stack",
    price: 130.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=400&fit=crop",
    category: "hoodies",
    description: "Comodidad para sesiones de código",
  },
  {
    id: "7",
    name: "Stickers Pack Dev",
    price: 15.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    category: "accesorios",
    description: "Pack de 20 stickers tech",
  },
  {
    id: "8",
    name: "Polo React Developer",
    price: 60.00,
    currency: "S/",
    image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=400&fit=crop",
    category: "camisetas",
    description: "Diseño minimalista React",
  },
];
