// src/pages/OrderConfirmation.js
import React from 'react';
import { Container, Typography, Box, Card, CardContent, Button } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const OrderConfirmation = () => {
  return (
    <Container maxWidth="sm" sx={{ py: 4, textAlign: 'center' }}>
      <Box sx={{ mb: 4 }}>
        <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
        <Typography variant="h3" gutterBottom>
          Order Confirmed!
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Thank you for your purchase. Your order has been placed successfully.
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Order Details
          </Typography>
          <Typography variant="body1" paragraph>
            Order Number: #ORD-2026-001
          </Typography>
          <Typography variant="body1" paragraph>
            Estimated Delivery: 3-5 business days
          </Typography>
          <Typography variant="body1" paragraph>
            You will receive a confirmation email with tracking information.
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
        <Button 
          variant="contained" 
          component={Link} 
          to="/"
          sx={{ 
            backgroundColor: '#1976d2',
            '&:hover': { backgroundColor: '#1565c0' }
          }}
        >
          Continue Shopping
        </Button>
        <Button 
          variant="outlined" 
          component={Link} 
          to="/profile"
          sx={{ 
            color: '#1976d2',
            borderColor: '#1976d2',
            '&:hover': { 
              backgroundColor: '#e3f2fd',
              borderColor: '#1565c0'
            }
          }}
        >
          View Orders
        </Button>
      </Box>
    </Container>
  );
};

export default OrderConfirmation;