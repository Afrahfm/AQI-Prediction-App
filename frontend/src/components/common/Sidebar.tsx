import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, IconButton, Tooltip } from '@mui/material';
import { Dashboard, Map, DirectionsCar, HealthAndSafety, Notifications, ChevronLeft, ChevronRight, AdminPanelSettings, Feedback as FeedbackIcon, Settings } from '@mui/icons-material';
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
            borderRadius: 3,
            minHeight: 48,
            justifyContent: isCollapsed ? 'center' : 'initial',
            px: 2.5,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            '&.Mui-selected': {
              bgcolor: 'transparent',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                borderRadius: '12px',
                boxShadow: `inset 0 0 0 1px ${alpha(theme.palette.primary.main, 0.3)}`,
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                left: -16,
                top: '50%',
                transform: 'translateY(-50%)',
                height: 24,
                width: 4,
                bgcolor: theme.palette.primary.main,
                borderRadius: '0 4px 4px 0',
                boxShadow: `0 0 8px ${theme.palette.primary.main}`,
              },
              '& .MuiListItemIcon-root': {
                color: 'primary.main',
                transform: 'scale(1.1)',
                filter: `drop-shadow(0 0 4px ${alpha(theme.palette.primary.main, 0.4)})`,
              },
              '& .MuiListItemText-primary': {
                color: 'primary.main',
                fontWeight: 700,
              }
            },
            '&:hover': {
              bgcolor: alpha(theme.palette.text.primary, 0.04),
              transform: 'translateX(4px)',
            }
          }}
        >
          <ListItemIcon sx={{ 
            minWidth: 0, 
            mr: isCollapsed ? 0 : 2, 
            justifyContent: 'center',
            color: isSelected ? 'primary.main' : 'text.secondary',
            transition: 'all 0.3s ease'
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
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? 'primary.main' : 'text.primary',
                      fontSize: '0.9rem',
                      letterSpacing: '-0.01em',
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
  const { user } = useAuth();

  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard fontSize="small" />, path: '/dashboard' },
    ...(user?.role !== 'admin' ? [
      { text: 'Map', icon: <Map fontSize="small" />, path: '/map' },
      { text: 'Routes', icon: <DirectionsCar fontSize="small" />, path: '/routes' },
      { text: 'Route History', icon: <DirectionsCar fontSize="small" />, path: '/routes/history' },
      { text: 'Health', icon: <HealthAndSafety fontSize="small" />, path: '/health' },
    ] : []),
    { text: 'Alerts', icon: <Notifications fontSize="small" />, path: '/alerts' },
    ...(user?.role !== 'admin' ? [
      { text: 'Feedback', icon: <FeedbackIcon fontSize="small" />, path: '/feedback' }
    ] : [])
  ];

  if (user?.role === 'admin') {
    menuItems.push({ text: 'Admin', icon: <AdminPanelSettings fontSize="small" />, path: '/admin' });
  }

  // Settings should be available for everyone
  menuItems.push({ text: 'Settings', icon: <Settings fontSize="small" />, path: '/settings' });

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%', 
      bgcolor: 'background.paper',
      width: isCollapsed ? 88 : 280,
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      borderRight: 1, 
      borderColor: 'divider',
      overflowX: 'hidden',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    }}>
      <Box sx={{ p: 2, pt: 3, display: 'flex', alignItems: 'center', justifyContent: isCollapsed ? 'center' : 'space-between', minHeight: 80 }}>
        {!isCollapsed && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ 
              width: 32, height: 32, 
              borderRadius: '8px', 
              background: 'linear-gradient(135deg, #42A5F5 0%, #1E88E5 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 800, fontSize: 18,
              boxShadow: '0 4px 12px rgba(30, 136, 229, 0.3)'
            }}>
              A
            </Box>
            <Box component="span" sx={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', color: 'text.primary' }}>
              AERIS
            </Box>
          </Box>
        )}
        <IconButton 
          onClick={() => setIsCollapsed(!isCollapsed)} 
          size="small" 
          sx={{ 
            bgcolor: 'action.hover', 
            boxShadow: 'inset 0 0 0 1px rgba(15,23,42,0.1)',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.1)' }
          }}>
          {isCollapsed ? <ChevronRight fontSize="small" /> : <ChevronLeft fontSize="small" />}
        </IconButton>
      </Box>
      
      <List sx={{ flexGrow: 1, pt: 2, pb: 4, overflowY: 'auto' }}>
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
    </Box>
  );
}
