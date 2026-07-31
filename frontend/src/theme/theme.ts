import { createTheme } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material/styles';

export const getTheme = (mode: PaletteMode) => createTheme({
  palette: {
    mode,
    primary: {
      main: mode === 'light' ? '#1a5276' : '#2e86c1',
      light: mode === 'light' ? '#2e86c1' : '#5dade2',
      dark: mode === 'light' ? '#0e2f44' : '#1a5276',
    },
    secondary: {
      main: mode === 'light' ? '#e67e22' : '#f39c12',
      light: '#f39c12',
      dark: '#d35400',
    },
    success: { main: '#27ae60' },
    warning: { main: '#f1c40f' },
    error: { main: '#e74c3c' },
    info: { main: '#8e44ad' },
    background: {
      default: mode === 'light' ? '#f4f6f9' : '#121212',
      paper: mode === 'light' ? '#ffffff' : '#1e1e1e',
    },
    text: {
      primary: mode === 'light' ? '#2c3e50' : '#ffffff',
      secondary: mode === 'light' ? '#7f8c8d' : '#aaaaaa',
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 600 },
    h2: { fontSize: '2rem', fontWeight: 600 },
    h3: { fontSize: '1.75rem', fontWeight: 500 },
    h4: { fontSize: '1.5rem', fontWeight: 500 },
    h5: { fontSize: '1.25rem', fontWeight: 500, textTransform: 'uppercase' },
    h6: { fontSize: '1rem', fontWeight: 500 },
    body1: { fontSize: '1rem' },
    body2: { fontSize: '0.875rem' },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: mode === 'light' ? '0 4px 6px rgba(0,0,0,0.05)' : '0 4px 6px rgba(0,0,0,0.4)',
          border: mode === 'light' ? '1px solid #dce1e8' : '1px solid #333',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: mode === 'light' ? '0 8px 12px rgba(0,0,0,0.1)' : '0 8px 12px rgba(0,0,0,0.6)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          textTransform: 'none',
          fontWeight: 500,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          backgroundColor: mode === 'light' ? '#ffffff' : '#1e1e1e',
          color: mode === 'light' ? '#2c3e50' : '#ffffff'
        }
      }
    }
  },
});

export const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return '#00e400'; // Good
  if (aqi <= 100) return '#ffff00'; // Satisfactory
  if (aqi <= 200) return '#ff7e00'; // Moderate
  if (aqi <= 300) return '#ff0000'; // Poor
  if (aqi <= 400) return '#8f3f97'; // Very Poor
  return '#7e0023'; // Severe
};
