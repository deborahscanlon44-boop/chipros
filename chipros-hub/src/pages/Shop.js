// src/pages/Shop.js
import React, { useState, useEffect } from 'react';
import { Container, Grid, TextField, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import PhoneCard from '../components/PhoneCard';

// Import your images with correct relative paths
import iphone14Pro from '../assets/phones/iphone-14-pro.jpg';
import samsungGalaxyS23 from '../assets/phones/samsung-galaxy-s23.jpg';
import googlePixel7 from '../assets/phones/google-pixel-7.jpg';
import oneplus11 from '../assets/phones/oneplus-11.jpg';

const Shop = () => {
  const [phones, setPhones] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('');

  // Mock data with imported images
  useEffect(() => {
    const mockPhones = [
      {
        id: 1,
        name: "iPhone 14 Pro",
        brand: "Apple",
        model: "14 Pro",
        price: 999,
        condition: "New",
        image: iphone14Pro,
        description: "Latest iPhone with A16 Bionic chip"
      },
      {
        id: 2,
        name: "Samsung Galaxy S23",
        brand: "Samsung",
        model: "S23",
        price: 899,
        condition: "Like New",
        image: samsungGalaxyS23,
        description: "Flagship Android phone with great camera"
      },
      {
        id: 3,
        name: "Google Pixel 7",
        brand: "Google",
        model: "Pixel 7",
        price: 699,
        condition: "Used",
        image: googlePixel7,
        description: "Pure Android experience with AI features"
      },
      {
        id: 4,
        name: "OnePlus 11",
        brand: "OnePlus",
        model: "11",
        price: 749,
        condition: "New",
        image: oneplus11,
        description: "Fast charging and smooth performance"
      }
    ];
    setPhones(mockPhones);
  }, []);

  const filteredPhones = phones.filter(phone => {
    const matchesSearch = phone.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = brandFilter ? phone.brand === brandFilter : true;
    return matchesSearch && matchesBrand;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <h1>Shop Phones</h1>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Search Phones"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Brand</InputLabel>
            <Select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              label="Brand"
            >
              <MenuItem value="">All Brands</MenuItem>
              <MenuItem value="Apple">Apple</MenuItem>
              <MenuItem value="Samsung">Samsung</MenuItem>
              <MenuItem value="Google">Google</MenuItem>
              <MenuItem value="OnePlus">OnePlus</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {filteredPhones.map((phone) => (
          <Grid item xs={12} sm={6} md={4} key={phone.id}>
            <PhoneCard phone={phone} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Shop;