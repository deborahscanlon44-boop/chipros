// src/components/PhoneCard.js
import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const PhoneCard = ({ phone }) => {
  const { addToCart, cartCount } = useCart();

  const handleAddToCart = () => {
    addToCart(phone);
    alert(`${phone.name} added to cart!`);
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="200"
        image={phone.image}
        alt={phone.name}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x200/1976d2/ffffff?text=Phone+Image";
        }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {phone.name}
        </Typography>
        <Typography variant="h6" color="primary">
          ${phone.price}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {phone.brand} • {phone.model}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Condition: {phone.condition}
        </Typography>
      </CardContent>
      <Box sx={{ display: 'flex', gap: 1, m: 2 }}>
        <Button 
          variant="contained" 
          size="small"
          sx={{ flex: 1 }} 
          component={Link} 
          to={`/phone/${phone.id}`}
        >
          View Details
        </Button>
        <Button 
          variant="outlined" 
          size="small"
          sx={{ flex: 1 }}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </Box>
    </Card>
  );
};

export default PhoneCard;