import React from 'react';
import { Box, Typography, Slider, Checkbox, FormGroup, FormControlLabel } from '@mui/material';
import { useProducts } from '../context/ProductContext';
import { Size, Brand } from '../types';

const FilterPanel: React.FC = () => {
  const { filters, updateFilters } = useProducts();

  const sizes: Size[] = ['S', 'M', 'L', 'XL'];
  const brands: Brand[] = ['Nike', 'Adidas', 'Zara', 'H&M'];

  const handlePriceChange = (_event: Event, newValue: number | number[]) => {
    updateFilters({ priceRange: newValue as [number, number] });
  };

  const handleSizeChange = (size: Size) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    updateFilters({ sizes: newSizes });
  };

  const handleBrandChange = (brand: Brand) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    updateFilters({ brands: newBrands });
  };

  return (
    <Box sx={{ width: 250, p: 2, borderRight: 1, borderColor: 'divider' }}>
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>

      <Box sx={{ mt: 3 }}>
        <Typography gutterBottom>Price Range</Typography>
        <Slider
          value={filters.priceRange}
          onChange={handlePriceChange}
          valueLabelDisplay="auto"
          min={0}
          max={1000}
        />
        <Typography variant="caption">
          ${filters.priceRange[0]} - ${filters.priceRange[1]}
        </Typography>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography gutterBottom>Sizes</Typography>
        <FormGroup>
          {sizes.map((size) => (
            <FormControlLabel
              key={size}
              control={
                <Checkbox
                  checked={filters.sizes.includes(size)}
                  onChange={() => handleSizeChange(size)}
                />
              }
              label={size}
            />
          ))}
        </FormGroup>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography gutterBottom>Brands</Typography>
        <FormGroup>
          {brands.map((brand) => (
            <FormControlLabel
              key={brand}
              control={
                <Checkbox
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                />
              }
              label={brand}
            />
          ))}
        </FormGroup>
      </Box>
    </Box>
  );
};

export default FilterPanel;