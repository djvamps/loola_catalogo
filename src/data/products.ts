
// 1. Importa la imagen al principio del archivo
import reforcementgelImg from '../assets/pro/reforcementgel.jpg';
import rubberImg from '../assets/pro/rubber.jpg';
import milkiImg from '../assets/pro/milki.jpg';
import protectionImg from '../assets/pro/protection.jpg';
import ultraglossyImg from '../assets/pro/ultraglossy.jpg';
import velvetImg from '../assets/pro/velvet.jpg';
import basecoatacidImg from '../assets/pro/basecoatacid.jpg';
import activacionrepairImg from '../assets/pro/activacionrepair.jpg';

import top_finish_gelImg from '../assets/pre/top_finish_gel.jpg';
import primerImg from '../assets/pre/primer.jpg';
import pressGelImg from '../assets/pre/pressGel.jpg';
import acidPrimerImg from '../assets/pre/acidPrimer.jpg';


export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  description?: string;
  // Añade esta línea:
  wholesale?: { cant: string; price: number }[];
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: "all", name: "Todo" },
  { id: "preparadores", name: "Preparadores" },
  { id: "hoodies", name: "Hoodies" },
  { id: "accesorios", name: "Accesorios" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Reinforcement Gel Polish",
    price: 22.00,
    currency: "S/",
    image: reforcementgelImg,
    category: "preparadores",
    description: "Base densa, cristalina y resistente que aporta dureza y protección. Su efecto “titanio” evita que el esmalte semipermanente salte por golpes o torceduras. Ideal para fijas stress y decoraciones pequeñas, además de encapsular glitter, cola de sirena, ala de ángel y más.",
    wholesale: [
      { cant: "Unidad", price: 22 },
      { cant: "Docena (12 unds)", price: 20 },
      { cant: "Cajón (144 unds)", price: 15 },
    ],
  },
  {
    id: "2",
    name: "Rubber base coat",
    price: 22.00,
    currency: "S/",
    image: rubberImg,
    category: "preparadores",
    description: "Base cristalina, densa y autonivelable que aporta dureza y protección. Con efecto titanio, evita saltosdel esmalte semipermanente y permite nivelación rápida sin derrames.",
                // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
  },
  {
    id: "3",
    name: "Milky White topo coat",
    price: 22.00,
    currency: "S/",
    image: milkiImg,
    category: "hoodies",
    description: "Acabado lechoso y elegante, perfecto para degradé, encapsulados y manicura francesa, con brillo duradero.",
            // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
  },
  {
    id: "4",
    name: "Protection Press on",
    price: 22.00,
    currency: "S/",
    image: protectionImg,
    category: "accesorios",
    description: "Top coat de protección para uñas postizas que te ofrece resultados profesionales y un brillo deslumbrante.",
                // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
    
  },
  {
    id: "5",
    name: "Ultra glossy ",
    price: 22.00,
    currency: "S/",
    image: ultraglossyImg,
    category: "preparadores",
    description: "Finalizador ultra brillante para esmalte semipermanente y estructuras acrílicas o de gel. Prolonga la duración y protege con filtros UV contra el amarillamiento del acabado.",
            // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
  },
  {
    id: "6",
    name: "Velvet",
    price: 22.00,
    currency: "S/",
    image: velvetImg,
    category: "hoodies",
    description: "Finalizador ultra-mate efecto terciopelo. Sella y matiza cualquier en cualquier color de esmalte semipermanente con acabado perfecto",
        // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
  },
  {
    id: "7",
    name: "Base Coat Acid",
    price: 22.00,
    currency: "S/",
    image: basecoatacidImg,
    category: "preparadores",
    description: "Base Coat Ácido Cherimoya de uso profesional. Protege la uña natural, mejora la adhesión y el acabado, brindando mayor durabilidad a sistemas en gel, acrílico o polygel",
    // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
  },
  {
    id: "8",
    name: "Activation Repairr",
    price: 22.00,
    currency: "S/",
    image: activacionrepairImg,
    category: "preparadores",
    description: "Intensifica el color en sistemas de uñas. Brillo resistente de alto impacto que dura más de 25 días.",
     // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 22 },
    { cant: "Docena (12 unds)", price: 20 },
    { cant: "Cajón (144 unds)", price: 15 },
  ]
  },

  {
    id: "9",
    name: "top finish gel ",
    price: 17.00,
    currency: "S/",
    image: top_finish_gelImg,
    category: "preparadores",
    description: "Es un TOP COAT que aporta mucho brillo y resistencia al acabado de tus uñas, tanto de acrílico como de gel.",
     // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 17 },
    { cant: "Docena (12 unds)", price: 15 },
    { cant: "Cajón (144 unds)", price: 12 },
  ]
  },
  {
    id: "10",
    name: "Primer",
    price: 17.00,
    currency: "S/",
    image: primerImg,
    category: "hoodies",
    description: "Su fórmula a base de alcohol isopropílico y acetona, genera una deshidratación suave. No requiere curado en cabina UV.",
        // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 17 },
    { cant: "Docena (12 unds)", price: 15 },
    { cant: "Cajón (144 unds)", price: 12 },
  ]
  },
  {
    id: "11",
    name: "Press Gel",
    price: 17.00,
    currency: "S/",
    image: pressGelImg,
    category: "preparadores",
    description: "Prepara las uñas, aplica de pH y base coat. Aplica Press Gel, coloca el tip sin burbujas y cura en lámpara LED de 1 a 2 minutos.",
    // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 17 },
    { cant: "Docena (12 unds)", price: 15 },
    { cant: "Cajón (144 unds)", price: 12 },
  ]
  },
  {
    id: "12",
    name: "Acid Primer",
    price: 17.00,
    
    currency: "S/",
    image: acidPrimerImg,
    category: "preparadores",
    description: "El primer con ácido se usa para uñas grasas o con sudoración excesiva que causan levantamiento del producto.",
        // Añade esto:
    wholesale: [
    { cant: "Unidad", price: 17 },
    { cant: "Docena (12 unds)", price: 15 },
    { cant: "Cajón (144 unds)", price: 12 },
  ]
  },
];
