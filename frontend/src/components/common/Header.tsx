import { AppBar, Toolbar, Typography, IconButton, Box, InputBase, Badge, Avatar, Select, MenuItem, FormControl } from '@mui/material';
import { Search, Notifications, Language as LanguageIcon } from '@mui/icons-material';
import { alpha, styled } from '@mui/material/styles';
import { useAuth } from '../../hooks/useAuth';
import { useContext } from 'react';
import { LanguageContext, LANGUAGES } from '../../context/LanguageContext';
import { useTranslation } from '../../hooks/useTranslation';

const SearchContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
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
  
  const tSearch = useTranslation("Search location...");
  const tGuest = useTranslation("Guest");

  return (
    <Box sx={{ flexShrink: 0 }}>
      {/* Main Navigation Header */}
      <AppBar position="static" color="primary" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
            <Typography variant="h5" component="div" sx={{ fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>
              🌍 AirQualityAI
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

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FormControl variant="standard" sx={{ m: 1, minWidth: 120, display: { xs: 'none', sm: 'flex' }, flexDirection: 'row', alignItems: 'center' }}>
              <LanguageIcon sx={{ color: 'white', mr: 1, fontSize: 20 }} />
              <Select
                value={language}
                onChange={(e) => {
                  const newLang = e.target.value as string;
                  setLanguage(newLang);
                }}
                disableUnderline
                sx={{ 
                  color: 'white', 
                  fontSize: '0.875rem',
                  '& .MuiSvgIcon-root': { color: 'white' }
                }}
              >
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code} sx={{ fontSize: '0.875rem' }}>
                    {lang.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <IconButton size="large" aria-label="show new notifications" color="inherit" sx={{ mr: 1 }}>
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>
            <Typography variant="body2" sx={{ color: 'white', fontWeight: 500, display: { xs: 'none', sm: 'block' }, mr: 1 }}>
              {user?.name || tGuest}
            </Typography>
            <IconButton size="small" edge="end" aria-label="account of current user" color="inherit">
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
              </Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
