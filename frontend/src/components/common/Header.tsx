import { AppBar, Toolbar, Typography, IconButton, Box, InputBase, Avatar, Select, MenuItem, FormControl, Menu, Divider, Button, Tooltip, Badge } from '@mui/material';
import { Search, Language as LanguageIcon, DarkMode, LightMode, KeyboardArrowDown, Person, NotificationsOutlined, AccessTime, Logout } from '@mui/icons-material';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { useAuth } from '../../hooks/useAuth';
import { useContext, useState, useEffect } from 'react';
import { LanguageContext, LANGUAGES } from '../../context/LanguageContext';
import { useTranslation } from '../../hooks/useTranslation';
import { ThemeContext } from '../../theme/ThemeContext';
import { useNavigate } from 'react-router-dom';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 9999,
  backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.primary.main, 0.05) : alpha(theme.palette.text.primary, 0.08),
  border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
  '&:hover': {
    backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.primary.main, 0.08) : alpha(theme.palette.text.primary, 0.12),
    borderColor: theme.palette.primary.light,
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  transition: 'all 0.3s ease',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2.5),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.2, 1, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(5)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    fontWeight: 500,
    fontSize: '0.875rem',
    [theme.breakpoints.up('md')]: {
      width: '28ch',
      '&:focus': { width: '36ch' }
    },
  },
}));

export default function Header() {
  const { user, logout } = useAuth();
  const { language, setLanguage } = useContext(LanguageContext);
  const { mode, toggleColorMode } = useContext(ThemeContext);
  const theme = useTheme();
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  
  const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null);
  const notifOpen = Boolean(notifAnchorEl);
  const handleNotifClick = (event: React.MouseEvent<HTMLElement>) => setNotifAnchorEl(event.currentTarget);
  const handleNotifClose = () => setNotifAnchorEl(null);

  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/dashboard?location=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000); // update every min
    return () => clearInterval(timer);
  }, []);
  
  const tSearch = useTranslation("Search location...");
  const tGuest = useTranslation("Guest");
  const tProfile = useTranslation("Profile");
  const tLogout = useTranslation("Logout");

  return (
    <Box sx={{ flexShrink: 0 }}>
      <AppBar position="sticky" elevation={0} sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ minHeight: '80px !important', px: { xs: 2, sm: 4 } }}>
          
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', mr: 2 }}>
             {/* Mobile Logo Text */}
             <Box component="span" sx={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', color: 'primary.main' }}>
              AERIS
            </Box>
          </Box>

          <SearchContainer sx={{ display: { xs: 'none', sm: 'block' } }}>
            <SearchIconWrapper>
              <Search fontSize="small" />
            </SearchIconWrapper>
            <StyledInputBase 
              placeholder={tSearch} 
              inputProps={{ 'aria-label': 'search' }} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
          </SearchContainer>

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 3 } }}>
            
            {/* Real-time Clock */}
            <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', color: 'text.secondary', gap: 1 }}>
              <AccessTime fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: 600, letterSpacing: '0.02em' }}>
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Typography>
            </Box>

            {/* API Sync Indicator */}
            <Tooltip title="API Synced Real-time">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 1, p: 1, borderRadius: 2, bgcolor: alpha(theme.palette.success.main, 0.1) }}>
                <span className="api-sync-dot" />
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'success.main', display: { xs: 'none', sm: 'block' } }}>Live</Typography>
              </Box>
            </Tooltip>
            
            <IconButton onClick={toggleColorMode} sx={{ bgcolor: alpha(theme.palette.text.primary, 0.04), width: 40, height: 40, transition: 'transform 0.2s', '&:hover': { transform: 'rotate(15deg)' } }}>
              {mode === 'dark' ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>

            <Box>
              <IconButton onClick={handleNotifClick} sx={{ bgcolor: alpha(theme.palette.text.primary, 0.04), width: 40, height: 40, transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.1)' } }}>
                <Badge badgeContent={2} color="error" variant="dot">
                  <NotificationsOutlined fontSize="small" />
                </Badge>
              </IconButton>
              <Menu
                anchorEl={notifAnchorEl}
                open={notifOpen}
                onClose={handleNotifClose}
                onClick={handleNotifClose}
                slotProps={{
                  paper: {
                    elevation: 0,
                    sx: {
                      overflow: 'visible',
                      filter: 'drop-shadow(0px 8px 32px rgba(0,0,0,0.15))',
                      mt: 1.5,
                      borderRadius: 4,
                      minWidth: 320,
                      maxWidth: 360,
                      border: `1px solid ${theme.palette.divider}`,
                      backdropFilter: 'blur(16px)',
                      background: theme.palette.background.paper,
                    },
                  }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <Box sx={{ px: 3, py: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Notifications</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={handleNotifClose} sx={{ py: 2, px: 3, whiteSpace: 'normal', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'error.main' }}>High AQI Alert: Andheri</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, lineHeight: 1.4 }}>
                      AQI in your frequent route is currently 154 (Unhealthy). Consider wearing a mask.
                    </Typography>
                  </Box>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleNotifClose} sx={{ py: 2, px: 3, whiteSpace: 'normal', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>AI Prediction Update</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, lineHeight: 1.4 }}>
                      Tomorrow's air quality in Mumbai is expected to improve by 15%.
                    </Typography>
                  </Box>
                </MenuItem>
              </Menu>
            </Box>

            <FormControl variant="outlined" size="small" sx={{ minWidth: 120, display: { xs: 'none', md: 'flex' } }}>
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value as string)}
                IconComponent={KeyboardArrowDown}
                startAdornment={<LanguageIcon sx={{ color: 'text.secondary', mr: 1, ml: 1.5, fontSize: 18 }} />}
                sx={{ 
                  borderRadius: 9999,
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  bgcolor: alpha(theme.palette.text.primary, 0.04),
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                }}
              >
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code} sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
              <Button
                onClick={handleClick}
                sx={{
                  p: 0.5,
                  pr: { xs: 0.5, md: 2 },
                  minWidth: 'auto',
                  borderRadius: 9999,
                  border: `1px solid ${theme.palette.divider}`,
                  bgcolor: theme.palette.mode === 'light' ? '#FFFFFF' : alpha(theme.palette.background.paper, 0.8),
                  color: 'text.primary',
                  transition: 'all 0.2s',
                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.04), borderColor: 'primary.light', transform: 'none', boxShadow: 'none' }
                }}
              >
                <Avatar sx={{ width: 36, height: 36, background: 'linear-gradient(135deg, #42A5F5 0%, #1E88E5 100%)', fontSize: '1rem', fontWeight: 700 }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
                </Avatar>
                <Box sx={{ display: { xs: 'none', md: 'block' }, ml: 2, textAlign: 'left' }}>
                  <Typography variant="subtitle2" sx={{ lineHeight: 1.2, textTransform: 'none', letterSpacing: '-0.01em', fontWeight: 700 }}>
                    {user?.name || tGuest}
                  </Typography>
                </Box>
                <KeyboardArrowDown sx={{ ml: 1, fontSize: 18, color: 'text.secondary', display: { xs: 'none', md: 'block' } }} />
              </Button>

              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                onClick={handleClose}
                slotProps={{
                  paper: {
                    elevation: 0,
                    sx: {
                      overflow: 'visible',
                      filter: 'drop-shadow(0px 8px 32px rgba(0,0,0,0.15))',
                      mt: 1.5,
                      borderRadius: 4,
                      minWidth: 220,
                      border: `1px solid ${theme.palette.divider}`,
                      backdropFilter: 'blur(16px)',
                      background: theme.palette.background.paper,
                      '& .MuiAvatar-root': { width: 32, height: 32, ml: -0.5, mr: 1.5 },
                    },
                  }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <Box sx={{ px: 2.5, py: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontSize: '0.9rem' }}>{user?.name || tGuest}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{user?.email || 'guest@airqualityai.com'}</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { handleClose(); navigate('/profile'); }} sx={{ my: 0.5, mx: 1, borderRadius: 2, py: 1 }}>
                  <Person fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} /> <span style={{ fontWeight: 500 }}>{tProfile}</span>
                </MenuItem>
                <MenuItem onClick={() => { handleClose(); logout(); navigate('/login'); }} sx={{ my: 0.5, mx: 1, borderRadius: 2, py: 1, color: 'error.main', '&:hover': { bgcolor: 'error.50' } }}>
                  <Logout fontSize="small" sx={{ mr: 1.5, color: 'inherit' }} /> <span style={{ fontWeight: 500 }}>{tLogout}</span>
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
