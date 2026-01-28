// src/pages/About.js
import React from 'react';
import { Container, Typography, Box, Grid, Card, CardContent } from '@mui/material';

const About = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" gutterBottom sx={{ color: '#1976d2' }}>
          About Chipros Hub
        </Typography>
        <Typography variant="h5" color="textSecondary" sx={{ mb: 3 }}>
          Your Trusted Phone Marketplace
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h4" gutterBottom sx={{ color: '#1976d2' }}>
                Our Story
              </Typography>
              <Typography variant="body1" paragraph>
                Chipros Hub was founded with a simple mission: to create a trusted marketplace where people can 
                buy and sell phones with confidence. We understand that phones are essential in today's world, 
                and we're committed to making the buying and selling process as smooth as possible.
              </Typography>
              <Typography variant="body1" paragraph>
                Since our launch, we've helped thousands of customers find the perfect phone or get the best 
                value for their old devices. Our team is dedicated to maintaining the highest standards of 
                service and security.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h4" gutterBottom sx={{ color: '#1976d2' }}>
                Our Mission
              </Typography>
              <Typography variant="body1" paragraph>
                To provide a secure, user-friendly platform where customers can buy and sell phones with 
                confidence, ensuring fair prices and reliable transactions.
              </Typography>
              <Typography variant="h4" gutterBottom sx={{ color: '#1976d2', mt: 3 }}>
                Our Values
              </Typography>
              <Typography variant="body1" paragraph>
                <strong>Trust:</strong> We maintain the highest standards of integrity in every transaction.
              </Typography>
              <Typography variant="body1" paragraph>
                <strong>Quality:</strong> We ensure all phones meet our quality standards.
              </Typography>
              <Typography variant="body1" paragraph>
                <strong>Customer Focus:</strong> Your satisfaction is our top priority.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 6, p: 4, backgroundColor: '#e3f2fd', borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom align="center" sx={{ color: '#1976d2' }}>
          Why Choose Chipros Hub?
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" align="center" gutterBottom>
              Secure Transactions
            </Typography>
            <Typography variant="body2" align="center" color="textSecondary">
              We provide secure payment methods and verification processes to protect your transactions.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" align="center" gutterBottom>
              Quality Assurance
            </Typography>
            <Typography variant="body2" align="center" color="textSecondary">
              Every phone is carefully inspected and verified before being listed on our platform.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" align="center" gutterBottom>
              Easy Process
            </Typography>
            <Typography variant="body2" align="center" color="textSecondary">
              Simple buying and selling process with clear instructions and support.
            </Typography>
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom sx={{ color: '#1976d2' }}>
          Contact Us
        </Typography>
        <Typography variant="body1" paragraph>
          Have questions? We're here to help!
        </Typography>
        <Typography variant="body1">
          Email: <a href="mailto:info@chiproshub.com" style={{ color: '#1976d2' }}>info@chiproshub.com</a>
        </Typography>
        <Typography variant="body1">
          Phone: (808) 34410046
        </Typography>
      </Box>
    </Container>
  );
};

export default About;