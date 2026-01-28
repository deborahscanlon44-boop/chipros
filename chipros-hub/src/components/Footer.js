// src/components/Footer.js
import React from 'react';
import { Paper, Typography, Container, Box, Grid, Link } from '@mui/material';

const Footer = () => {
  return (
    <Paper 
      component="footer" 
      elevation={3} 
      sx={{ 
        py: 4, 
        mt: 5, 
        backgroundColor: '#1976d2', 
        color: 'white' 
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Chipros Hub
            </Typography>
            <Typography variant="body2" paragraph>
              Your trusted platform for buying and selling phones with confidence.
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Box>
              <Link href="/" color="inherit" underline="hover" display="block" sx={{ mb: 1 }}>
                Home
              </Link>
              <Link href="/shop" color="inherit" underline="hover" display="block" sx={{ mb: 1 }}>
                Shop
              </Link>
              <Link href="/sell" color="inherit" underline="hover" display="block" sx={{ mb: 1 }}>
                Sell
              </Link>
              <Link href="/about" color="inherit" underline="hover" display="block" sx={{ mb: 1 }}>
                About Us
              </Link>
              <Link href="/cart" color="inherit" underline="hover" display="block" sx={{ mb: 1 }}>
                Cart
              </Link>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>Email:</strong> <a href="mailto:info@chiproshub.com" style={{ color: 'white' }}>info@chiproshub.com</a>
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>Phone:</strong> (555) 123-4567
            </Typography>
            <Typography variant="body2">
              <strong>Address:</strong> 123 Phone Street, Tech City, TC 12345
            </Typography>
          </Grid>
        </Grid>
        
        <Box sx={{ 
          pt: 3, 
          mt: 3, 
          borderTop: '1px solid rgba(255,255,255,0.2)',
          textAlign: 'center'
        }}>
          <Typography variant="body2">
            © {new Date().getFullYear()} Chipros Hub. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Paper>
  );
};

export default Footer;