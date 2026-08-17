export type Product = {
  id: number;
  name: string;
  color: string;
  price: number;
  originalPrice: number;
  background: string;
  accent: string;
  ink: string;
  sizes: string[];
};

export type CartItem = {
  product: Product;
  size: string;
};

export const products: Product[] = [
  { id: 1, name: 'Essential Pink Tee', color: 'Rose', price: 3200, originalPrice: 4500, background: '#e8a6ab', accent: '#f4c8c5', ink: '#33282c', sizes: ['XL', '2XL', '3XL', '4XL'] },
  { id: 2, name: 'Essential Black Tee', color: 'Noir', price: 3000, originalPrice: 4200, background: '#b8b9b1', accent: '#d7d7cd', ink: '#202321', sizes: ['XL', '2XL', '3XL', '4XL'] },
  { id: 3, name: 'Cream Oversized Tee', color: 'Oat', price: 3400, originalPrice: 4700, background: '#dfd1b9', accent: '#f1e9d9', ink: '#3f372f', sizes: ['XL', '2XL', '3XL', '4XL'] },
  { id: 4, name: 'Cloud White Tee', color: 'Cloud', price: 3100, originalPrice: 4300, background: '#d5ddd9', accent: '#eef2ed', ink: '#263331', sizes: ['XL', '2XL', '3XL', '4XL'] },
];

export const money = (value: number) => `KES ${value.toLocaleString('en-KE')}`;