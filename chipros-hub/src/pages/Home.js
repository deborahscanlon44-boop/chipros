// src/pages/Home.js
import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import CustomCarousel from '../components/Carousel';

// Import your images with correct relative paths
import iphone14Pro from '../assets/phones/iphone-14-pro.jpg';
import samsungGalaxyS23 from '../assets/phones/samsung-galaxy-s23.jpg';
import googlePixel7 from '../assets/phones/google-pixel-7.jpg';

const Home = () => {
  // Define carousel images with imported images
  const carouselImages = [
    {
      id: 1,
      image: iphone14Pro,
      title: "Premium Phones at Great Prices",
      description: "Find the latest models at competitive prices"
    },
    {
      id: 2,
      image: samsungGalaxyS23,
      title: "Sell Your Old Phone",
      description: "Get the best price for your used device"
    },
    {
      id: 3,
      image: googlePixel7,
      title: "Verified and Trusted Deals",
      description: "Secure transactions with verified sellers"
    }
  ];

  // Featured phones data with imported images
  const featuredPhones = [
    {
      id: 1,
      name: "iPhone 14 Pro",
      price: 999,
      image: iphone14Pro,
      rating: 4.8,
      brand: "Apple"
    },
    {
      id: 2,
      name: "Samsung Galaxy S23",
      price: 899,
      image: samsungGalaxyS23,
      rating: 4.7,
      brand: "Samsung"
    },
    {
      id: 3,
      name: "Google Pixel 7",
      price: 699,
      image: googlePixel7,
      rating: 4.6,
      brand: "Google"
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Carousel Section */}
      <Box sx={{ mb: 6, borderRadius: 2, overflow: 'hidden', boxShadow: 3 }}>
        <CustomCarousel items={carouselImages} />
      </Box>

      {/* Welcome Section */}
      <Box textAlign="center" sx={{ mb: 6 }}>
        <Typography variant="h2" gutterBottom>
          Welcome to Chipros Hub
        </Typography>
        <Typography variant="h5" color="textSecondary" sx={{ mb: 4 }}>
          Your one-stop destination for buying and selling phones
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
          <Button 
            variant="contained" 
            size="large" 
            component={Link} 
            to="/shop"
            sx={{ 
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            Browse Phones
          </Button>
          <Button 
            variant="outlined" 
            size="large" 
            component={Link} 
            to="/sell"
            sx={{ 
              color: '#1976d2',
              borderColor: '#1976d2',
              '&:hover': { 
                backgroundColor: '#e3f2fd',
                borderColor: '#1565c0'
              }
            }}
          >
            Sell Your Phone
          </Button>
        </Box>
      </Box>

      {/* Featured Phones Section */}
      <Typography variant="h4" align="center" gutterBottom sx={{ mt: 6, mb: 4 }}>
        Featured Phones
      </Typography>
      
      <Grid container spacing={3}>
        {featuredPhones.map((phone) => (
          <Grid item xs={12} sm={6} md={4} key={phone.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6
                }
              }}
            >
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
                <Typography variant="h6" color="primary" gutterBottom>
                  ${phone.price}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Brand: {phone.brand}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Rating: {phone.rating}/5 ⭐
                </Typography>
              </CardContent>
              <Button 
                variant="contained" 
                sx={{ m: 2, backgroundColor: '#1976d2' }} 
                component={Link} 
                to={`/phone/${phone.id}`}
              >
                View Details
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Call to Action Section */}
      <Box 
        sx={{ 
          mt: 8, 
          p: 4, 
          backgroundColor: '#e3f2fd', 
          borderRadius: 2, 
          textAlign: 'center'
        }}
      >
        <Typography variant="h4" gutterBottom>
          Ready to Buy or Sell?
        </Typography>
        <Typography variant="h6" color="textSecondary" sx={{ mb: 3 }}>
          Join thousands of satisfied customers on Chipros Hub
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button 
            variant="contained" 
            size="large" 
            component={Link} 
            to="/shop"
            sx={{ 
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            Start Shopping
          </Button>
          <Button 
            variant="outlined" 
            size="large" 
            component={Link} 
            to="/sell"
            sx={{ 
              color: '#1976d2',
              borderColor: '#1976d2',
              '&:hover': { 
                backgroundColor: '#e3f2fd',
                borderColor: '#1565c0'
              }
            }}
          >
            List Your Phone
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;