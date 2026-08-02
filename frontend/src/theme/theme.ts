import { createTheme } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material/styles';

export const getTheme = (mode: PaletteMode) => createTheme({
  palette: {
    mode,
    primary: {
      main: mode === 'light' ? '#0f172a' : '#f8fafc', // Slate 900 / 50
      light: mode === 'light' ? '#334155' : '#ffffff',
      dark: mode === 'light' ? '#020617' : '#cbd5e1',
    },
    secondary: {
      main: '#3b82f6', // Blue 500
      light: '#60a5fa',
      dark: '#2563eb',
    },
    success: { main: '#10b981' }, // Emerald 500
    warning: { main: '#f59e0b' }, // Amber 500
    error: { main: '#ef4444' }, // Red 500
    info: { main: '#6366f1' }, // Indigo 500
    background: {
      default: mode === 'light' ? '#fafafa' : '#0a0a0a',
      paper: mode === 'light' ? '#ffffff' : '#111111',
    },
    text: {
      primary: mode === 'light' ? '#0f172a' : '#f8fafc',
      secondary: mode === 'light' ? '#64748b' : '#94a3b8',
    }
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.025em' },
    h2: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.025em' },
    h3: { fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em' },
    h4: { fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.025em' },
    h5: { fontSize: '1.125rem', fontWeight: 600 },
    h6: { fontSize: '1rem', fontWeight: 600 },
    body1: { fontSize: '0.9375rem', lineHeight: 1.5 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    subtitle1: { fontSize: '0.875rem', fontWeight: 500 },
    subtitle2: { fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: mode === 'light' 
            ? '0 4px 24px rgba(0,0,0,0.04)' 
            : '0 4px 24px rgba(0,0,0,0.4)',
          border: mode === 'light' ? '1px solid #f1f5f9' : '1px solid #1e293b',
          backgroundImage: 'none',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: mode === 'light' 
              ? '0 12px 32px rgba(0,0,0,0.08)' 
              : '0 12px 32px rgba(0,0,0,0.6)',
            borderColor: mode === 'light' ? '#e2e8f0' : '#334155',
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
          padding: '8px 24px',
          boxShadow: 'none',
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transform: 'translateY(-1px)',
          }
        }
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: mode === 'light' ? '1px solid #e2e8f0' : '1px solid #1e293b',
          backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(17, 17, 17, 0.8)',
          backdropFilter: 'blur(12px)',
          color: mode === 'light' ? '#0f172a' : '#f8fafc'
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
            borderRadius: 12,
            transition: 'all 0.2s',
            '&:hover fieldset': {
              borderColor: mode === 'light' ? '#cbd5e1' : '#475569',
            },
            '&.Mui-focused fieldset': {
              borderWidth: '2px',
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
        }
      }
    }
  },
});

export const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return '#10b981'; // Emerald Good
  if (aqi <= 100) return '#f59e0b'; // Amber Satisfactory
  if (aqi <= 200) return '#f97316'; // Orange Moderate
  if (aqi <= 300) return '#ef4444'; // Red Poor
  if (aqi <= 400) return '#8b5cf6'; // Violet Very Poor
  return '#9f1239'; // Rose Severe
};
