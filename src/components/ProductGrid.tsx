import React from 'react';
import Box from '@mui/material/Box';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';

const ProductGrid: React.FC = () => {
  const { filteredProducts } = useProducts();

  return (
    <Box sx={{ 
      display: 'grid',
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, 1fr)',
        md: 'repeat(3, 1fr)',
        lg: 'repeat(4, 1fr)'
      },
      gap: 2,
      p: 2
    }}>
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Box>
  );
};

export default ProductGrid;