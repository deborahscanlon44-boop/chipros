// src/components/CustomerSupport.js (Enhanced Version)
import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Button, 
  Dialog, 
  DialogContent, 
  DialogTitle, 
  IconButton, 
  Typography, 
  TextField, 
  List, 
  ListItem, 
  ListItemText, 
  Avatar, 
  InputAdornment,
  Fab,
  Tabs,
  Tab,
  Paper,
  Chip
} from '@mui/material';
import { Close, Send, Chat, Email, Phone, SupportAgent, Info, Help } from '@mui/icons-material';

const CustomerSupport = () => {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can we help you today?", sender: 'support', time: '10:00 AM', avatar: 'S' },
  ]);
  const [message, setMessage] = useState('');
  const [ticketId, setTicketId] = useState(null);

  const quickFaq = [
    { question: "How do I list my phone for sale?", answer: "Click on 'Sell' in the navigation menu and follow the listing process." },
    { question: "What payment methods do you accept?", answer: "We accept all major credit cards and PayPal." },
    { question: "How long does shipping take?", answer: "Most orders ship within 1-2 business days." },
    { question: "Can I return a phone?", answer: "Yes, we offer a 30-day return policy for all phones." }
  ];

  useEffect(() => {
    if (open && !ticketId) {
      setTicketId('TKT-' + Math.floor(Math.random() * 10000));
    }
  }, [open, ticketId]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveTab(0);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        sender: 'user',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: 'U'
      };
      setMessages([...messages, newMessage]);
      setMessage('');
      
      // Simulate support response after a delay
      setTimeout(() => {
        const supportResponse = {
          id: messages.length + 2,
          text: "Thanks for your message! Our support team will get back to you shortly.",
          sender: 'support',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          avatar: 'S'
        };
        setMessages(prev => [...prev, supportResponse]);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleQuickFaq = (answer) => {
    const newMessage = {
      id: messages.length + 1,
      text: answer,
      sender: 'support',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: 'S'
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <>
      {/* Floating Support Button */}
      <Fab
        color="primary"
        aria-label="support"
        onClick={handleOpen}
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1300,
          backgroundColor: '#1976d2',
          '&:hover': {
            backgroundColor: '#1565c0',
          },
          animation: 'pulse 2s infinite'
        }}
      >
        <Chat />
      </Fab>

      {/* Add CSS animation for the pulse effect */}
      <style jsx>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(25, 118, 210, 0); }
          100% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0); }
        }
      `}</style>

      {/* Support Chat Dialog */}
      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: {
            height: '70vh',
            display: 'flex',
            flexDirection: 'column',
          }
        }}
      >
        <DialogTitle 
          sx={{ 
            backgroundColor: '#1976d2', 
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SupportAgent />
            <Typography variant="h6">Customer Support</Typography>
            {ticketId && (
              <Chip 
                label={ticketId} 
                size="small" 
                sx={{ 
                  backgroundColor: 'white', 
                  color: '#1976d2',
                  ml: 1
                }} 
              />
            )}
          </Box>
          <IconButton 
            aria-label="close" 
            onClick={handleClose}
            sx={{ color: 'white' }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={activeTab} 
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{ backgroundColor: '#e3f2fd' }}
          >
            <Tab label="Chat" icon={<Chat />} iconPosition="start" />
            <Tab label="FAQ" icon={<Help />} iconPosition="start" />
            <Tab label="Contact" icon={<Info />} iconPosition="start" />
          </Tabs>
        </Box>
        
        <DialogContent 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            flex: 1,
            p: 0
          }}
        >
          {activeTab === 0 && (
            <>
              {/* Chat Messages */}
              <Box 
                sx={{ 
                  flex: 1, 
                  overflowY: 'auto', 
                  p: 2,
                  backgroundColor: '#f5f7fa'
                }}
              >
                <List>
                  {messages.map((msg) => (
                    <ListItem 
                      key={msg.id} 
                      sx={{ 
                        justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        mb: 1
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1
                        }}
                      >
                        {msg.sender === 'support' && (
                          <Avatar 
                            sx={{ 
                              bgcolor: '#1976d2', 
                              width: 24, 
                              height: 24,
                              fontSize: '0.75rem'
                            }}
                          >
                            {msg.avatar}
                          </Avatar>
                        )}
                        <Box
                          sx={{
                            maxWidth: '70%',
                            p: 1.5,
                            borderRadius: 2,
                            backgroundColor: msg.sender === 'user' ? '#1976d2' : '#e3f2fd',
                            color: msg.sender === 'user' ? 'white' : 'black',
                          }}
                        >
                          <ListItemText
                            primary={msg.text}
                            secondary={msg.time}
                            primaryTypographyProps={{ variant: 'body2' }}
                            secondaryTypographyProps={{ 
                              variant: 'caption', 
                              color: msg.sender === 'user' ? 'rgba(255,255,255,0.7)' : 'textSecondary' 
                            }}
                          />
                        </Box>
                        {msg.sender === 'user' && (
                          <Avatar 
                            sx={{ 
                              bgcolor: '#4caf50', 
                              width: 24, 
                              height: 24,
                              fontSize: '0.75rem'
                            }}
                          >
                            {msg.avatar}
                          </Avatar>
                        )}
                      </Box>
                    </ListItem>
                  ))}
                </List>
              </Box>

              {/* Message Input */}
              <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  variant="outlined"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton 
                          onClick={handleSendMessage}
                          disabled={!message.trim()}
                          sx={{ color: '#1976d2' }}
                        >
                          <Send />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </>
          )}

          {activeTab === 1 && (
            <Box sx={{ p: 2, overflowY: 'auto' }}>
              <Typography variant="h6" gutterBottom>
                Frequently Asked Questions
              </Typography>
              {quickFaq.map((faq, index) => (
                <Paper key={index} sx={{ mb: 2, p: 2, cursor: 'pointer' }} onClick={() => handleQuickFaq(faq.answer)}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                    {faq.question}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                    {faq.answer}
                  </Typography>
                </Paper>
              ))}
            </Box>
          )}

          {activeTab === 2 && (
            <Box sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Contact Options
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button 
                  startIcon={<Email />} 
                  variant="outlined" 
                  size="large"
                  onClick={() => window.location.href = 'mailto:info@chiproshub.com'}
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Email Support
                  <Typography variant="caption" display="block" sx={{ mt: 0.5, color: 'textSecondary' }}>
                    info@chiproshub.com
                  </Typography>
                </Button>
                <Button 
                  startIcon={<Phone />} 
                  variant="outlined" 
                  size="large"
                  onClick={() => window.location.href = 'tel:+15551234567'}
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Phone Support
                  <Typography variant="caption" display="block" sx={{ mt: 0.5, color: 'textSecondary' }}>
                    (555) 123-4567
                  </Typography>
                </Button>
                <Button 
                  startIcon={<Chat />} 
                  variant="outlined" 
                  size="large"
                  onClick={() => setActiveTab(0)}
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Live Chat
                  <Typography variant="caption" display="block" sx={{ mt: 0.5, color: 'textSecondary' }}>
                    Available 24/7
                  </Typography>
                </Button>
              </Box>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CustomerSupport;