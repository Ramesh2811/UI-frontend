import React, { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, Button, Box, Modal } from '@mui/material';
import ReactImageZoom from 'react-image-zoom';
import { useCart } from '../context/CartContext';
import { Product, Size } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [open, setOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<Size | ''>('');
  const { addToCart } = useCart();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize);
      setSelectedSize('');
    }
  };

  const zoomProps = {
    width: 400,
    height: 500,
    zoomWidth: 500,
    img: product.imageUrl,
    zoomPosition: "original"
  };

  return (
    <>
      <Card sx={{ maxWidth: 345, m: 1 }}>
        <CardMedia
          component="img"
          height="300"
          image={product.imageUrl}
          alt={product.name}
          onClick={handleOpen}
          sx={{ cursor: 'zoom-in' }}
        />
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ${product.price}
          </Typography>
          <Box sx={{ mt: 1 }}>
            {product.availableSizes.map((size) => (
              <Button
                key={size}
                size="small"
                variant={selectedSize === size ? "contained" : "outlined"}
                sx={{ mr: 1, minWidth: 40 }}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </Button>
            ))}
          </Box>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            disabled={!selectedSize}
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </CardContent>
      </Card>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="zoom-modal"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ bgcolor: 'background.paper', p: 2 }}>
          <ReactImageZoom {...zoomProps} />
        </Box>
      </Modal>
    </>
  );
};

export default ProductCard;