// src/pages/PhoneDetails.js
import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';

// Import your images
import iphone14Pro from '../assets/phones/iphone-14-pro.jpg';
import samsungGalaxyS23 from '../assets/phones/samsung-galaxy-s23.jpg';
import googlePixel7 from '../assets/phones/google-pixel-7.jpg';
import oneplus11 from '../assets/phones/oneplus-11.jpg';

const PhoneDetails = () => {
  const { id } = useParams();

  // Mock data with imported images
  const phone = {
    id: 1,
    name: "iPhone 14 Pro",
    brand: "Apple",
    model: "14 Pro",
    price: 999,
    condition: "New",
    image: iphone14Pro,
    description: "Latest iPhone with A16 Bionic chip, 48MP camera system, and all-day battery life.",
    specifications: {
      screen: "6.1-inch Super Retina XDR",
      storage: "128GB",
      ram: "6GB",
      battery: "3200mAh",
      os: "iOS 16"
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <img 
            src={phone.image} 
            alt={phone.name} 
            style={{ width: '100%', borderRadius: '8px' }}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400x300/1976d2/ffffff?text=Phone+Image";
            }}
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="h3" gutterBottom>
            {phone.name}
          </Typography>
          
          <Typography variant="h4" color="primary" gutterBottom>
            ${phone.price}
          </Typography>
          
          <Typography variant="body1" color="textSecondary" gutterBottom>
            Brand: {phone.brand} • Model: {phone.model}
          </Typography>
          
          <Typography variant="body1" color="textSecondary" gutterBottom>
            Condition: {phone.condition}
          </Typography>
          
          <Typography variant="body1" paragraph>
            {phone.description}
          </Typography>
          
          <Button 
            variant="contained" 
            size="large" 
            sx={{ mr: 2 }}
          >
            Buy Now
          </Button>
          <Button 
            variant="outlined" 
            size="large"
          >
            Add to Cart
          </Button>
        </Grid>
        
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Specifications
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="text.secondary">Screen</Typography>
                  <Typography>{phone.specifications.screen}</Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="text.secondary">Storage</Typography>
                  <Typography>{phone.specifications.storage}</Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="text.secondary">RAM</Typography>
                  <Typography>{phone.specifications.ram}</Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="text.secondary">Battery</Typography>
                  <Typography>{phone.specifications.battery}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PhoneDetails; // This line is crucial!