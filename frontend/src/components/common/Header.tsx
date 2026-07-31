import { AppBar, Toolbar, Typography, IconButton, Box, InputBase, Badge, Avatar, Select, MenuItem, FormControl } from '@mui/material';
import { Search, Notifications, Language as LanguageIcon, DarkMode, LightMode } from '@mui/icons-material';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { useAuth } from '../../hooks/useAuth';
import { useContext } from 'react';
import { LanguageContext, LANGUAGES } from '../../context/LanguageContext';
import { useTranslation } from '../../hooks/useTranslation';
import { ThemeContext } from '../../theme/ThemeContext';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.text.primary, 0.05),
  '&:hover': {
    backgroundColor: alpha(theme.palette.text.primary, 0.1),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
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
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

export default function Header() {
  const { user } = useAuth();
  const { language, setLanguage } = useContext(LanguageContext);
  const { mode, toggleColorMode } = useContext(ThemeContext);
  const theme = useTheme();
  
  const tSearch = useTranslation("Search location...");
  const tGuest = useTranslation("Guest");
  const tSystemAdmin = useTranslation("System Admin");

  return (
    <Box sx={{ flexShrink: 0 }}>
      {/* Main Navigation Header */}
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
            <Typography variant="h5" component="div" color="primary" sx={{ fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>
              🌱 AirQualityAI
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <SearchContainer>
            <SearchIconWrapper>
              <Search />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder={tSearch}
              inputProps={{ 'aria-label': 'search' }}
            />
          </SearchContainer>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            
            <IconButton onClick={toggleColorMode} color="inherit" sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}>
              {mode === 'dark' ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
            </IconButton>

            <FormControl variant="outlined" size="small" sx={{ minWidth: 120, display: { xs: 'none', sm: 'flex' } }}>
              <Select
                value={language}
                onChange={(e) => {
                  const newLang = e.target.value as string;
                  setLanguage(newLang);
                }}
                startAdornment={<LanguageIcon sx={{ color: 'success.main', mr: 1, ml: 1, fontSize: 18 }} />}
                sx={{ 
                  borderRadius: 8,
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'white',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
                }}
              >
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code} sx={{ fontSize: '0.875rem' }}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box sx={{ display: 'flex', alignItems: 'center', ml: 2, pl: 2, borderLeft: 1, borderColor: 'divider' }}>
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'success.main', mr: 1, fontWeight: 'bold' }}>
                {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.2 }}>
                  {user?.name || tGuest}
                </Typography>
                <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700, fontSize: '0.7rem' }}>
                  {user ? 'USER' : 'GUEST'}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
