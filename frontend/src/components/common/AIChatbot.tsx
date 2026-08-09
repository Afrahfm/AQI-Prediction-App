import { useState, useRef, useEffect } from 'react';
import { Box, Fab, Popover, Typography, TextField, IconButton, Paper, Divider, CircularProgress } from '@mui/material';
import { SmartToy, Close, Send, Person } from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import { useLocation } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export default function AIChatbot() {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Hi! I'm the AQI Assistant. How can I help you today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const location = useLocation();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'ai-chat-popover' : undefined;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (open) {
      scrollToBottom();
    }
  }, [messages, open]);

  const handleSend = async () => {
    if (!input.trim() || !user) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user'
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    
    try {
      const response = await api.post('/ai/chat', {
        message: userMessage.text,
        context: location.pathname
      });
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.data.response,
        sender: 'ai'
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Failed to get AI response", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: 'ai'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null; // Only show for logged in users

  return (
    <>
      <Fab 
        color="primary" 
        aria-label="chat" 
        onClick={handleClick}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
          boxShadow: '0 8px 24px rgba(30, 136, 229, 0.4)'
        }}
      >
        <SmartToy />
      </Fab>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        slotProps={{
          paper: {
            sx: {
              mt: -2,
              ml: -2,
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
              border: '1px solid',
              borderColor: 'divider'
            }
          }
        }}
      >
        <Paper sx={{ width: 340, height: 480, display: 'flex', flexDirection: 'column' }} elevation={0}>
          {/* Header */}
          <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <SmartToy />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>AQI Assistant</Typography>
            </Box>
            <IconButton size="small" onClick={handleClose} sx={{ color: 'inherit' }}>
              <Close fontSize="small" />
            </IconButton>
          </Box>
          
          <Divider />

          {/* Messages Area */}
          <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2, bgcolor: 'background.default' }}>
            {messages.map((msg) => (
              <Box key={msg.id} sx={{ display: 'flex', gap: 1, flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                <Box sx={{ 
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                  bgcolor: msg.sender === 'user' ? 'primary.light' : 'secondary.main',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                  {msg.sender === 'user' ? <Person fontSize="small" /> : <SmartToy fontSize="small" />}
                </Box>
                <Box sx={{ 
                  p: 1.5, borderRadius: 3, 
                  bgcolor: msg.sender === 'user' ? 'primary.main' : 'background.paper',
                  color: msg.sender === 'user' ? 'primary.contrastText' : 'text.primary',
                  border: msg.sender === 'ai' ? '1px solid' : 'none',
                  borderColor: 'divider',
                  maxWidth: '75%',
                  borderTopRightRadius: msg.sender === 'user' ? 4 : 12,
                  borderTopLeftRadius: msg.sender === 'ai' ? 4 : 12,
                }}>
                  <Typography variant="body2">{msg.text}</Typography>
                </Box>
              </Box>
            ))}
            {loading && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: 'secondary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  <SmartToy fontSize="small" />
                </Box>
                <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center' }}>
                  <CircularProgress size={16} />
                </Box>
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Box>

          <Divider />

          {/* Input Area */}
          <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField 
                fullWidth
                size="small"
                placeholder="Ask about AQI, predictions..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 9999 } }}
              />
              <IconButton 
                color="primary" 
                onClick={handleSend}
                disabled={!input.trim() || loading}
                sx={{ bgcolor: 'primary.50', '&:hover': { bgcolor: 'primary.100' } }}
              >
                <Send fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Paper>
      </Popover>
    </>
  );
}
