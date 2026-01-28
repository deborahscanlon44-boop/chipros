// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { CartProvider } from './contexts/CartContext'; // Import CartProvider
import theme from './styles/theme';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomerSupport from './components/CustomerSupport';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Sell from './pages/Sell';
import Profile from './pages/Profile';
import PhoneDetails from './pages/PhoneDetails';
import About from './pages/About';
import Cart from './pages/Cart'; // Import Cart component
import Checkout from './pages/Checkout'; // Import Checkout component
import OrderConfirmation from './pages/OrderConfirmation'; // Import Order Confirmation component

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider> {/* Wrap your app with CartProvider */}
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="/phone/:id" element={<PhoneDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
          </Routes>
          <Footer />
          <CustomerSupport />
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;