import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Button, Typography } from '@mui/material';
import { Dashboard, Map, DirectionsCar, HealthAndSafety, Notifications, Person, Logout } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTranslation } from '../../hooks/useTranslation';

const TranslatedMenuItem = ({ item, isSelected, navigate }: any) => {
  const translatedText = useTranslation(item.text);
  
  return (
    <ListItem disablePadding sx={{ mb: 1 }}>
      <ListItemButton 
        selected={isSelected}
        onClick={() => navigate(item.path)}
        sx={{
          mx: 2,
          borderRadius: 1,
          '&.Mui-selected': {
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            '& .MuiListItemIcon-root': {
              color: 'primary.contrastText',
            },
            '&:hover': {
              bgcolor: 'primary.dark',
            }
          }
        }}
      >
        <ListItemIcon sx={{ minWidth: 40 }}>
          {item.icon}
        </ListItemIcon>
        <ListItemText primary={translatedText} sx={{ '& .MuiListItemText-primary': { fontWeight: isSelected ? 600 : 500 } }} />
      </ListItemButton>
    </ListItem>
  );
};

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  
  const tLogout = useTranslation("Logout");

  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { text: 'Map', icon: <Map />, path: '/map' },
    { text: 'Routes', icon: <DirectionsCar />, path: '/routes' },
    { text: 'Health', icon: <HealthAndSafety />, path: '/health' },
    { text: 'Alerts', icon: <Notifications />, path: '/alerts' },
    { text: 'Profile', icon: <Person />, path: '/profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'background.paper' }}>
      <Box sx={{ p: 2, display: { xs: 'block', sm: 'none' } }}>
        <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>🌍 AirQualityAI</Typography>
      </Box>
      <List sx={{ flexGrow: 1, pt: 2 }}>
        {menuItems.map((item) => (
          <TranslatedMenuItem 
            key={item.text} 
            item={item} 
            isSelected={location.pathname.startsWith(item.path)} 
            navigate={navigate} 
          />
        ))}
      </List>
      
      <Divider />
      <Box sx={{ p: 2 }}>
        <Button 
          variant="outlined" 
          color="error" 
          fullWidth 
          startIcon={<Logout />}
          onClick={handleLogout}
        >
          {tLogout}
        </Button>
        <Typography variant="caption" display="block" align="center" color="textSecondary" sx={{ mt: 2 }}>
          v2.1.0
        </Typography>
      </Box>
    </Box>
  );
}
