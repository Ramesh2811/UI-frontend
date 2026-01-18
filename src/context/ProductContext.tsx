import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { sampleProducts } from '../utils/sampleProducts';
import { Product, FilterState } from '../types';

interface ProductContextType {
  filters: FilterState;
  updateFilters: (newFilters: Partial<FilterState>) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  filteredProducts: Product[];
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    sizes: [],
    brands: [],
  });

  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(sampleProducts);
  }, []);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters({ ...filters, ...newFilters });
  };

  const filteredProducts = products.filter((product) => {
    const priceInRange = 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1];
    
    const sizeMatch = 
      filters.sizes.length === 0 || 
      product.availableSizes.some(size => filters.sizes.includes(size));
    
    const brandMatch = 
      filters.brands.length === 0 || 
      filters.brands.includes(product.brand);

    return priceInRange && sizeMatch && brandMatch;
  });

  return (
    <ProductContext.Provider 
      value={{ 
        filters, 
        updateFilters, 
        products, 
        setProducts, 
        filteredProducts 
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};