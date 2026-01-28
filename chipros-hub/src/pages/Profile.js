import React, { useState } from 'react';
import { Container, Typography, Box, Avatar, Button, List, ListItem, ListItemText, Divider } from '@mui/material';

const Profile = () => {
  const [user] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    joinDate: "January 2023"
  });

  const [listings] = useState([
    { id: 1, name: "iPhone 13 Pro", price: 799, status: "Sold" },
    { id: 2, name: "Samsung Galaxy S22", price: 649, status: "Available" }
  ]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box textAlign="center" sx={{ mb: 4 }}>
        <Avatar 
          sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: '#1976d2' }}
        >
          JD
        </Avatar>
        <Typography variant="h4">{user.name}</Typography>
        <Typography variant="h6" color="text.secondary">{user.email}</Typography>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          Account Information
        </Typography>
        <Typography variant="body1">Phone: {user.phone}</Typography>
        <Typography variant="body1">Member since: {user.joinDate}</Typography>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom>
          Your Listings
        </Typography>
        <List>
          {listings.map((listing) => (
            <div key={listing.id}>
              <ListItem>
                <ListItemText
                  primary={listing.name}
                  secondary={`$${listing.price} • Status: ${listing.status}`}
                />
              </ListItem>
              <Divider />
            </div>
          ))}
        </List>
      </Box>
    </Container>
  );
};

export default Profile;