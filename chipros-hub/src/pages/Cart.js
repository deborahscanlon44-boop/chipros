// src/pages/Cart.js
import React from 'react';
import { Container, Typography, Box, Card, CardContent, Button, Grid, IconButton, Chip } from '@mui/material';
import { Remove, Add, Delete } from '@mui/icons-material';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (phoneId, newQuantity) => {
    updateQuantity(phoneId, newQuantity);
  };

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Your Cart is Empty
        </Typography>
        <Typography variant="h6" color="textSecondary" sx={{ mb: 3 }}>
          Looks like you haven't added any phones to your cart yet.
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          component={Link} 
          to="/shop"
          sx={{ backgroundColor: '#1976d2' }}
        >
          Browse Phones
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>
        Shopping Cart
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {cartItems.map((item) => (
            <Card key={item.id} sx={{ mb: 2, display: 'flex', alignItems: 'center', p: 2 }}>
              <Box component="img" 
                src={item.image} 
                alt={item.name} 
                sx={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 1, mr: 2 }}
                onError={(e) => e.target.src = "https://via.placeholder.com/100x100/1976d2/ffffff?text=Phone"}
              />
              
              <CardContent sx={{ flex: 1, p: 1 }}>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {item.brand} • ${item.price}
                </Typography>
              </CardContent>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                <IconButton 
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  size="small"
                >
                  <Remove />
                </IconButton>
                <Chip label={item.quantity} sx={{ mx: 1 }} />
                <IconButton 
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  size="small"
                >
                  <Add />
                </IconButton>
              </Box>
              
              <Typography variant="h6" sx={{ mr: 2 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>
              
              <IconButton 
                onClick={() => removeFromCart(item.id)}
                color="error"
                size="large"
              >
                <Delete />
              </IconButton>
            </Card>
          ))}
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Order Summary
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                {cartItems.map((item) => (
                  <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">
                      {item.name} x {item.quantity}
                    </Typography>
                    <Typography variant="body2">
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </Box>
              
              <Box sx={{ 
                borderTop: '1px solid #e0e0e0', 
                pt: 2, 
                mt: 2,
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center' 
              }}>
                <Typography variant="h6">
                  Total:
                </Typography>
                <Typography variant="h6" color="primary">
                  ${cartTotal.toFixed(2)}
                </Typography>
              </Box>
              
              <Button 
                variant="contained" 
                size="large" 
                fullWidth
                component={Link}
                to="/checkout"
                sx={{ 
                  mt: 3, 
                  backgroundColor: '#1976d2',
                  '&:hover': { backgroundColor: '#1565c0' }
                }}
              >
                Proceed to Checkout
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;