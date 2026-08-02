import { AppBar, Toolbar, Typography, IconButton, Box, InputBase, Avatar, Select, MenuItem, FormControl, Menu, Divider, Button } from '@mui/material';
import { Search, Language as LanguageIcon, DarkMode, LightMode, KeyboardArrowDown, Settings, Person, NotificationsOutlined } from '@mui/icons-material';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { useAuth } from '../../hooks/useAuth';
import { useContext, useState } from 'react';
import { LanguageContext, LANGUAGES } from '../../context/LanguageContext';
import { useTranslation } from '../../hooks/useTranslation';
import { ThemeContext } from '../../theme/ThemeContext';
import { useNavigate } from 'react-router-dom';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 9999,
  backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.text.primary, 0.04) : alpha(theme.palette.text.primary, 0.08),
  border: `1px solid ${theme.palette.divider}`,
  '&:hover': {
    backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.text.primary, 0.06) : alpha(theme.palette.text.primary, 0.12),
    borderColor: theme.palette.mode === 'light' ? '#cbd5e1' : '#475569',
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  transition: 'all 0.2s ease',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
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
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    fontWeight: 500,
    fontSize: '0.875rem',
    [theme.breakpoints.up('md')]: {
      width: '28ch',
      '&:focus': { width: '34ch' }
    },
  },
}));

export default function Header() {
  const { user } = useAuth();
  const { language, setLanguage } = useContext(LanguageContext);
  const { mode, toggleColorMode } = useContext(ThemeContext);
  const theme = useTheme();
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  
  const tSearch = useTranslation("Search location...");
  const tGuest = useTranslation("Guest");
  const tProfile = useTranslation("Profile");

  return (
    <Box sx={{ flexShrink: 0 }}>
      <AppBar position="sticky" elevation={0} sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ minHeight: '64px !important', px: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', mr: 2 }}>
            <Typography variant="h6" component="div" color="primary" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
              🌍 AirQualityAI
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }} />

          <SearchContainer sx={{ display: { xs: 'none', sm: 'block' } }}>
            <SearchIconWrapper>
              <Search fontSize="small" />
            </SearchIconWrapper>
            <StyledInputBase placeholder={tSearch} inputProps={{ 'aria-label': 'search' }} />
          </SearchContainer>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
            
            <IconButton onClick={toggleColorMode} sx={{ bgcolor: 'action.hover', width: 36, height: 36 }}>
              {mode === 'dark' ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>

            <IconButton sx={{ bgcolor: 'action.hover', width: 36, height: 36 }}>
              <NotificationsOutlined fontSize="small" />
            </IconButton>

            <FormControl variant="outlined" size="small" sx={{ minWidth: 100, display: { xs: 'none', sm: 'flex' } }}>
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value as string)}
                IconComponent={KeyboardArrowDown}
                startAdornment={<LanguageIcon sx={{ color: 'text.secondary', mr: 1, ml: 1.5, fontSize: 16 }} />}
                sx={{ 
                  borderRadius: 9999,
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  bgcolor: 'action.hover',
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
                  pr: 1.5,
                  borderRadius: 9999,
                  border: `1px solid ${theme.palette.divider}`,
                  bgcolor: 'background.paper',
                  color: 'text.primary',
                  '&:hover': { bgcolor: 'action.hover' }
                }}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem', fontWeight: 700 }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
                </Avatar>
                <Box sx={{ display: { xs: 'none', md: 'block' }, ml: 1.5, textAlign: 'left' }}>
                  <Typography variant="subtitle2" sx={{ lineHeight: 1.2, textTransform: 'none' }}>
                    {user?.name || tGuest}
                  </Typography>
                </Box>
                <KeyboardArrowDown sx={{ ml: 1, fontSize: 16, color: 'text.secondary', display: { xs: 'none', md: 'block' } }} />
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
                      filter: 'drop-shadow(0px 4px 24px rgba(0,0,0,0.1))',
                      mt: 1.5,
                      borderRadius: 3,
                      minWidth: 200,
                      border: `1px solid ${theme.palette.divider}`,
                      '& .MuiAvatar-root': { width: 32, height: 32, ml: -0.5, mr: 1.5 },
                    },
                  }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <Box sx={{ px: 2, py: 1.5 }}>
                  <Typography variant="subtitle2">{user?.name || tGuest}</Typography>
                  <Typography variant="caption" color="text.secondary">{user?.email || 'guest@airqualityai.com'}</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => navigate('/profile')} sx={{ my: 0.5, mx: 1, borderRadius: 1.5 }}>
                  <Person fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} /> {tProfile}
                </MenuItem>
                <MenuItem onClick={handleClose} sx={{ my: 0.5, mx: 1, borderRadius: 1.5 }}>
                  <Settings fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} /> Settings
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
