import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Button, Typography, IconButton, Tooltip } from '@mui/material';
import { Dashboard, Map, DirectionsCar, HealthAndSafety, Notifications, Person, Logout, ChevronLeft, ChevronRight, AdminPanelSettings, Feedback as FeedbackIcon } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTranslation } from '../../hooks/useTranslation';
import { motion, AnimatePresence } from 'framer-motion';
import { alpha, useTheme } from '@mui/material/styles';

const TranslatedMenuItem = ({ item, isSelected, navigate, isCollapsed }: any) => {
  const translatedText = useTranslation(item.text);
  const theme = useTheme();
  
  return (
    <ListItem disablePadding sx={{ mb: 1, px: 2 }}>
      <Tooltip title={isCollapsed ? translatedText : ''} placement="right" arrow>
        <ListItemButton 
          selected={isSelected}
          onClick={() => navigate(item.path)}
          sx={{
            borderRadius: 2,
            minHeight: 48,
            justifyContent: isCollapsed ? 'center' : 'initial',
            px: 2.5,
            transition: 'all 0.2s ease',
            position: 'relative',
            '&.Mui-selected': {
              bgcolor: 'transparent',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                borderRadius: 8,
                boxShadow: `inset 0 0 0 1px ${alpha(theme.palette.primary.main, 0.2)}`,
              },
              '& .MuiListItemIcon-root': {
                color: 'primary.main',
              },
              '& .MuiListItemText-primary': {
                color: 'primary.main',
                fontWeight: 700,
              }
            },
            '&:hover': {
              bgcolor: alpha(theme.palette.text.primary, 0.04),
            }
          }}
        >
          <ListItemIcon sx={{ 
            minWidth: 0, 
            mr: isCollapsed ? 0 : 2, 
            justifyContent: 'center',
            color: isSelected ? 'primary.main' : 'text.secondary',
            transition: 'all 0.2s ease'
          }}>
            {item.icon}
          </ListItemIcon>
          
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
              >
                <ListItemText 
                  primary={translatedText} 
                  sx={{ 
                    m: 0,
                    '& .MuiListItemText-primary': { 
                      fontWeight: isSelected ? 600 : 500,
                      color: isSelected ? 'primary.main' : 'text.primary',
                      fontSize: '0.9rem'
                    } 
                  }} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </ListItemButton>
      </Tooltip>
    </ListItem>
  );
};

export default function Sidebar({ isCollapsed, setIsCollapsed }: { isCollapsed: boolean, setIsCollapsed: (val: boolean) => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const tLogout = useTranslation("Logout");

  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard fontSize="small" />, path: '/dashboard' },
    { text: 'Map', icon: <Map fontSize="small" />, path: '/map' },
    { text: 'Routes', icon: <DirectionsCar fontSize="small" />, path: '/routes' },
    { text: 'Health', icon: <HealthAndSafety fontSize="small" />, path: '/health' },
    { text: 'Alerts', icon: <Notifications fontSize="small" />, path: '/alerts' },
    { text: 'Feedback', icon: <FeedbackIcon fontSize="small" />, path: '/feedback' },
    { text: 'Profile', icon: <Person fontSize="small" />, path: '/profile' },
  ];

  if (user?.role === 'admin') {
    menuItems.push({ text: 'Admin Panel', icon: <AdminPanelSettings fontSize="small" />, path: '/admin' });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%', 
      bgcolor: 'background.paper',
      width: isCollapsed ? 80 : 260,
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      borderRight: 1, 
      borderColor: 'divider',
      overflowX: 'hidden'
    }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: isCollapsed ? 'center' : 'space-between', minHeight: 72 }}>
        {!isCollapsed && (
          <Typography variant="h6" color="primary" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
            🌍 AirQualityAI
          </Typography>
        )}
        <IconButton onClick={() => setIsCollapsed(!isCollapsed)} size="small" sx={{ bgcolor: 'action.hover' }}>
          {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </IconButton>
      </Box>
      
      <List sx={{ flexGrow: 1, pt: 2 }}>
        {menuItems.map((item) => (
          <TranslatedMenuItem 
            key={item.text} 
            item={item} 
            isSelected={location.pathname.startsWith(item.path)} 
            navigate={navigate}
            isCollapsed={isCollapsed}
          />
        ))}
      </List>
      
      <Divider sx={{ mx: 2, my: 1, opacity: 0.5 }} />
      <Box sx={{ p: 2 }}>
        <Button 
          variant="outlined" 
          color="inherit" 
          fullWidth 
          onClick={handleLogout}
          sx={{ 
            justifyContent: isCollapsed ? 'center' : 'flex-start',
            minWidth: isCollapsed ? 'auto' : '100%',
            px: isCollapsed ? 0 : 2,
            color: 'text.secondary',
            borderColor: 'divider',
            '&:hover': { bgcolor: 'error.50', color: 'error.main', borderColor: 'error.main' }
          }}
        >
          <Logout sx={{ mr: isCollapsed ? 0 : 1, fontSize: 20 }} />
          {!isCollapsed && <span style={{ fontWeight: 600 }}>{tLogout}</span>}
        </Button>
      </Box>
    </Box>
  );
}
