import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const Sell = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    model: '',
    price: '',
    condition: '',
    description: '',
    contact: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Phone submitted:', formData);
    alert('Phone listing submitted successfully!');
    setFormData({
      name: '',
      brand: '',
      model: '',
      price: '',
      condition: '',
      description: '',
      contact: ''
    });
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Sell Your Phone
      </Typography>
      
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField
          fullWidth
          label="Phone Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        
        <TextField
          fullWidth
          label="Brand"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        
        <TextField
          fullWidth
          label="Model"
          name="model"
          value={formData.model}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        
        <TextField
          fullWidth
          label="Price ($)"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Condition</InputLabel>
          <Select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            required
          >
            <MenuItem value="New">New</MenuItem>
            <MenuItem value="Like New">Like New</MenuItem>
            <MenuItem value="Good">Good</MenuItem>
            <MenuItem value="Fair">Fair</MenuItem>
            <MenuItem value="Poor">Poor</MenuItem>
          </Select>
        </FormControl>
        
        <TextField
          fullWidth
          label="Description"
          name="description"
          multiline
          rows={4}
          value={formData.description}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        
        <TextField
          fullWidth
          label="Contact Information"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        
        <Button 
          type="submit" 
          variant="contained" 
          size="large"
          sx={{ mt: 2 }}
        >
          List Phone for Sale

          // Add this at the bottom of the Sell page component, before the closing Container
<Box sx={{ mt: 4, p: 3, backgroundColor: '#e3f2fd', borderRadius: 2 }}>
  <Typography variant="h6" gutterBottom>
    Questions? Need Help?
  </Typography>
  <Typography variant="body2">
    Contact us at <a href="mailto:info@chiproshub.com" style={{ color: '#1976d2' }}>info@chiproshub.com</a> for assistance with your listing.
  </Typography>
</Box>
        </Button>
      </Box>
    </Container>
  );
};

export default Sell;