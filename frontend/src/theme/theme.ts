import { createTheme } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material/styles';

export const getTheme = (mode: PaletteMode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#1E88E5', // Apple Blue
      light: '#42A5F5',
      dark: '#1565C0',
    },
    secondary: {
      main: '#00C853', // Google Green
      light: '#69F0AE',
      dark: '#00B248',
    },
    success: { main: '#00C853' }, // Emerald 500
    warning: { main: '#F9A825' }, // Amber 500
    error: { main: '#EF4444' }, // Red 500
    info: { main: '#1E88E5' }, // Blue 500
    background: {
      default: mode === 'light' ? '#F8FAFC' : '#0F172A', // Slate 50 / Slate 900
      paper: mode === 'light' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(15, 23, 42, 0.7)', // Glassmorphism base
    },
    text: {
      primary: mode === 'light' ? '#0F172A' : '#FFFFFF',
      secondary: mode === 'light' ? '#64748B' : '#94A3B8',
    },
    divider: mode === 'light' ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)',
  },
  shape: {
    borderRadius: 20, // 20px card radius
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '48px', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }, // Hero
    h2: { fontSize: '34px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }, // Page Title
    h3: { fontSize: '28px', fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.3 }, // Section Title
    h4: { fontSize: '18px', fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.4 }, // Card Title
    body1: { fontSize: '16px', fontWeight: 400, lineHeight: 1.5 }, // Body
    body2: { fontSize: '14px', fontWeight: 400, lineHeight: 1.5 }, // Secondary
    caption: { fontSize: '12px', fontWeight: 500, letterSpacing: '0.02em', lineHeight: 1.5, display: 'block' }, // Caption
    // We override MUI defaults for the following just to be safe
    h5: { fontSize: '16px', fontWeight: 600 },
    h6: { fontSize: '14px', fontWeight: 600 },
    subtitle1: { fontSize: '14px', fontWeight: 500 },
    subtitle2: { fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: mode === 'light' 
            ? '0 8px 32px rgba(15, 23, 42, 0.04)' 
            : '0 8px 32px rgba(0, 0, 0, 0.4)',
          border: mode === 'light' ? '1px solid rgba(255, 255, 255, 0.5)' : '1px solid rgba(255, 255, 255, 0.05)',
          backgroundImage: mode === 'light' 
            ? 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)' 
            : 'linear-gradient(135deg, rgba(30,41,59,0.7) 0%, rgba(15,23,42,0.7) 100%)',
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease, border-color 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: mode === 'light' 
              ? '0 16px 48px rgba(15, 23, 42, 0.08)' 
              : '0 16px 48px rgba(0, 0, 0, 0.6)',
            borderColor: mode === 'light' ? 'rgba(30, 136, 229, 0.2)' : 'rgba(30, 136, 229, 0.4)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
          boxShadow: mode === 'light' ? '0 4px 12px rgba(30, 136, 229, 0.15)' : '0 4px 12px rgba(30, 136, 229, 0.3)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: mode === 'light' ? '0 6px 16px rgba(30, 136, 229, 0.25)' : '0 6px 16px rgba(30, 136, 229, 0.5)',
            transform: 'scale(1.02)',
          },
          '&:active': {
            transform: 'scale(0.98)',
          }
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: mode === 'light' ? '1px solid rgba(15, 23, 42, 0.05)' : '1px solid rgba(255, 255, 255, 0.05)',
          backgroundColor: mode === 'light' ? 'rgba(248, 250, 252, 0.8)' : 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          color: mode === 'light' ? '#0F172A' : '#FFFFFF',
          transition: 'background-color 0.3s ease, border-color 0.3s ease',
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRight: mode === 'light' ? '1px solid rgba(15, 23, 42, 0.05)' : '1px solid rgba(255, 255, 255, 0.05)',
        }
      }
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 16,
            transition: 'all 0.2s ease',
            backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.5)',
            '&:hover fieldset': {
              borderColor: mode === 'light' ? '#94A3B8' : '#475569',
            },
            '&.Mui-focused fieldset': {
              borderWidth: '2px',
              borderColor: '#1E88E5',
            },
          },
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          backdropFilter: 'blur(8px)',
        }
      }
    }
  },
});

export const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return '#00C853'; // Emerald Good
  if (aqi <= 100) return '#F9A825'; // Amber Satisfactory
  if (aqi <= 200) return '#F97316'; // Orange Moderate
  if (aqi <= 300) return '#EF4444'; // Red Poor
  if (aqi <= 400) return '#8B5CF6'; // Violet Very Poor
  return '#9F1239'; // Rose Severe
};
