// src/components/Carousel.js
import React, { useState, useEffect } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

const CustomCarousel = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? items.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === items.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  if (!items || items.length === 0) return null;

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: 2, mb: 6 }}>
      <Box sx={{ 
        display: 'flex', 
        transition: 'transform 0.5s ease-in-out',
        transform: `translateX(-${currentIndex * 100}%)`,
        height: 400
      }}>
        {items.map((item, index) => (
          <Box 
            key={item.id} 
            sx={{ 
              minWidth: '100%', 
              position: 'relative',
              backgroundImage: `url(${item.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center'
            }}
          >
            <Box 
              sx={{ 
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
              }}
            >
              <Typography 
                variant="h3" 
                component="h2" 
                sx={{ 
                  color: 'white', 
                  textAlign: 'center', 
                  mb: 2,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                }}
              >
                {item.title}
              </Typography>
              <Typography 
                variant="h5" 
                sx={{ 
                  color: 'white', 
                  textAlign: 'center',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Navigation Arrows */}
      <IconButton
        onClick={goToPrevious}
        sx={{
          position: 'absolute',
          left: 10,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'white',
          backgroundColor: 'rgba(25, 118, 210, 0.7)',
          '&:hover': {
            backgroundColor: 'rgba(21, 101, 192, 0.9)',
          },
        }}
      >
        <ChevronLeft />
      </IconButton>
      
      <IconButton
        onClick={goToNext}
        sx={{
          position: 'absolute',
          right: 10,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'white',
          backgroundColor: 'rgba(25, 118, 210, 0.7)',
          '&:hover': {
            backgroundColor: 'rgba(21, 101, 192, 0.9)',
          },
        }}
      >
        <ChevronRight />
      </IconButton>

      {/* Dots Indicator */}
      <Box sx={{ 
        position: 'absolute', 
        bottom: 20, 
        left: 0, 
        right: 0, 
        display: 'flex', 
        justifyContent: 'center',
        gap: 1 
      }}>
        {items.map((_, index) => (
          <div
            key={index}
            onClick={() => goToSlide(index)}
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: index === currentIndex ? '#1976d2' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = index === currentIndex ? '#1565c0' : 'rgba(255,255,255,0.8)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index === currentIndex ? '#1976d2' : 'rgba(255,255,255,0.5)'}
          />
        ))}
      </Box>
    </Box>
  );
};

export default CustomCarousel;