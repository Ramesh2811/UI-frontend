export type Size = 'S' | 'M' | 'L' | 'XL';
export type Brand = 'Nike' | 'Adidas' | 'Zara' | 'H&M';

export interface Product {
  id: number;
  name: string;
  price: number;
  brand: Brand;
  availableSizes: Size[];
  imageUrl: string;
  description: string;
}

export interface CartItem extends Product {
  size: Size;
  quantity: number;
}

export interface FilterState {
  priceRange: [number, number];
  sizes: Size[];
  brands: Brand[];
}