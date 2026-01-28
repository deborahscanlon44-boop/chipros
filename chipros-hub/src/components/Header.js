// src/components/Header.js
import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Badge, 
  IconButton, 
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import { 
  Link, 
  useLocation 
} from 'react-router-dom';
import { 
  ShoppingCart, 
  Menu as MenuIcon,
  Home as HomeIcon,
  Store as StoreIcon,
  Sell as SellIcon,
  Info as InfoIcon,
  Person as PersonIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { useCart } from '../contexts/CartContext';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerWidth = 240;

  const navItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/' },
    { text: 'Shop', icon: <StoreIcon />, path: '/shop' },
    { text: 'Sell', icon: <SellIcon />, path: '/sell' },
    { text: 'About', icon: <InfoIcon />, path: '/about' },
    { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
    { text: 'Cart', icon: <ShoppingCart />, path: '/cart' },
  ];

  const drawer = (
    <Box 
      onClick={handleDrawerToggle}
      sx={{ 
        textAlign: 'center', 
        height: '100%', 
        backgroundColor: '#1976d2',
        color: 'white'
      }}
    >
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        p: 2,
        backgroundColor: '#1565c0'
      }}>
        <Typography variant="h6" component="div">
          Chipros Hub
        </Typography>
        <IconButton sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton 
              component={Link} 
              to={item.path}
              sx={{ 
                '&.Mui-selected': { backgroundColor: '#e3f2fd' },
                '&.Mui-selected:hover': { backgroundColor: '#bbdefb' },
                color: location.pathname === item.path ? 'white' : 'rgba(255,255,255,0.7)',
                backgroundColor: location.pathname === item.path ? '#1565c0' : 'transparent',
                '&:hover': {
                  backgroundColor: '#1565c0',
                  color: 'white'
                }
              }}
            >
              <ListItemIcon sx={{ color: location.pathname === item.path ? 'white' : 'rgba(255,255,255,0.7)' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: 'white',
              fontWeight: 'bold',
              display: { xs: 'none', md: 'block' } // Hide on mobile
            }}
          >
            Chipros Hub
          </Typography>
          
          {/* Mobile Logo - Show on small screens */}
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: 'white',
              fontWeight: 'bold',
              display: { xs: 'block', md: 'none' } // Show on mobile
            }}
          >
            CH
          </Typography>
          
          {/* Desktop Navigation - Hidden on mobile */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/shop">Shop</Button>
            <Button color="inherit" component={Link} to="/sell">Sell</Button>
            <Button color="inherit" component={Link} to="/about">About</Button>
            <Button color="inherit" component={Link} to="/profile">Profile</Button>
            
            <IconButton 
              color="inherit" 
              component={Link} 
              to="/cart"
              sx={{ position: 'relative' }}
            >
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Box>
          
          {/* Mobile Cart Icon - Always visible on mobile */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
            <IconButton 
              color="inherit" 
              component={Link} 
              to="/cart"
              sx={{ position: 'relative' }}
            >
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: drawerWidth,
            backgroundColor: '#1976d2',
            color: 'white'
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;