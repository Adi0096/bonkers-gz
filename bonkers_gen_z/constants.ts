import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cyber Cargo Pants',
    price: 89.99,
    image: 'https://picsum.photos/400/500?random=1',
    category: 'Jeans & Bottoms',
    description: 'Oversized, multi-pocket cargo pants for the urban explorer.',
    stock: 20,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '2',
    name: 'Neon Glitch Hoodie',
    price: 65.00,
    image: 'https://picsum.photos/400/500?random=2',
    category: 'T-Shirts & Tops',
    description: 'Cotton blend hoodie with puff print neon graphics.',
    stock: 15,
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: '3',
    name: 'Acid Wash Bucket Hat',
    price: 25.50,
    image: 'https://picsum.photos/400/500?random=3',
    category: 'Accessories',
    description: 'Vintage wash bucket hat with distressed edges.',
    stock: 50,
    sizes: ['OS'],
  },
  {
    id: '4',
    name: 'Matrix Sunglasses',
    price: 40.00,
    image: 'https://picsum.photos/400/500?random=4',
    category: 'Accessories',
    description: 'Slim, black sunglasses. Red pill not included.',
    stock: 10,
    sizes: ['OS'],
  },
  {
    id: '5',
    name: 'Platform Combat Boots',
    price: 120.00,
    image: 'https://picsum.photos/400/500?random=5',
    category: 'Footwear',
    description: 'Chunky sole leather boots with metal hardware.',
    stock: 8,
    sizes: ['38', '39', '40', '41', '42'],
  },
  {
    id: '6',
    name: 'Mesh Crop Top',
    price: 35.00,
    image: 'https://picsum.photos/400/500?random=6',
    category: 'T-Shirts & Tops',
    description: 'Breathable mesh top, perfect for layering.',
    stock: 25,
    sizes: ['XS', 'S', 'M'],
  }
];

export const ADMIN_EMAIL = 'admin@gmail.com';
export const ADMIN_PASS = 'admin1234';