// src/pages/Checkout.js
import React, { useState } from 'react';
import { Container, Typography, Box, Card, CardContent, Button, Grid, TextField, FormControlLabel, Checkbox, Stepper, Step, StepLabel } from '@mui/material';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, cartTotal, shippingInfo, paymentInfo, setShippingInfo, setPaymentInfo, clearCart } = useCart();
  const [activeStep, setActiveStep] = useState(0);
  const [shippingForm, setShippingForm] = useState(shippingInfo || {
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: ''
  });
  const [paymentForm, setPaymentForm] = useState(paymentInfo || {
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [sameAsShipping, setSameAsShipping] = useState(true);

  const handleShippingChange = (e) => {
    setShippingForm({
      ...shippingForm,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentChange = (e) => {
    setPaymentForm({
      ...paymentForm,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    if (activeStep === 0) {
      setShippingInfo(shippingForm);
    } else if (activeStep === 1) {
      setPaymentInfo(paymentForm);
    }
    setActiveStep(activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handlePlaceOrder = () => {
    // In a real app, you would process the payment here
    alert('Order placed successfully! Thank you for your purchase.');
    clearCart();
    // Redirect to order confirmation page
  };

  const steps = ['Shipping Address', 'Payment Details', 'Review Order'];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>
        Checkout
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Shipping Address
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      name="firstName"
                      value={shippingForm.firstName}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      name="lastName"
                      value={shippingForm.lastName}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Address"
                      name="address"
                      value={shippingForm.address}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="City"
                      name="city"
                      value={shippingForm.city}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      label="State"
                      name="state"
                      value={shippingForm.state}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      label="ZIP Code"
                      name="zipCode"
                      value={shippingForm.zipCode}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone"
                      name="phone"
                      value={shippingForm.phone}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={shippingForm.email}
                      onChange={handleShippingChange}
                      required
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Order Summary
                </Typography>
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
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeStep === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Payment Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Name on Card"
                      name="cardName"
                      value={paymentForm.cardName}
                      onChange={handlePaymentChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Card Number"
                      name="cardNumber"
                      value={paymentForm.cardNumber}
                      onChange={handlePaymentChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Expiry Date (MM/YY)"
                      name="expiryDate"
                      value={paymentForm.expiryDate}
                      onChange={handlePaymentChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="CVV"
                      name="cvv"
                      value={paymentForm.cvv}
                      onChange={handlePaymentChange}
                      required
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Shipping Address
                </Typography>
                <Typography variant="body2">
                  {shippingForm.firstName} {shippingForm.lastName}
                </Typography>
                <Typography variant="body2">
                  {shippingForm.address}
                </Typography>
                <Typography variant="body2">
                  {shippingForm.city}, {shippingForm.state} {shippingForm.zipCode}
                </Typography>
                <Typography variant="body2">
                  {shippingForm.phone} • {shippingForm.email}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeStep === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Order Summary
                </Typography>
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
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Shipping Information
                </Typography>
                <Typography variant="body2">
                  {shippingForm.firstName} {shippingForm.lastName}
                </Typography>
                <Typography variant="body2">
                  {shippingForm.address}
                </Typography>
                <Typography variant="body2">
                  {shippingForm.city}, {shippingForm.state} {shippingForm.zipCode}
                </Typography>
                <Typography variant="body2">
                  {shippingForm.phone} • {shippingForm.email}
                </Typography>

                <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
                  Payment Information
                </Typography>
                <Typography variant="body2">
                  Card ending in: {paymentForm.cardNumber?.slice(-4) || '****'}
                </Typography>
                <Typography variant="body2">
                  Name: {paymentForm.cardName}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        {activeStep !== 0 && (
          <Button onClick={handleBack} variant="outlined">
            Back
          </Button>
        )}
        {activeStep === steps.length - 1 ? (
          <Button 
            variant="contained" 
            onClick={handlePlaceOrder}
            sx={{ 
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            Place Order
          </Button>
        ) : (
          <Button 
            variant="contained" 
            onClick={handleNext}
            sx={{ 
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            Continue
          </Button>
        )}
      </Box>
    </Container>
  );
};

export default Checkout;