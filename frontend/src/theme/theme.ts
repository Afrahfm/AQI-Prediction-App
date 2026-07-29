import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1a5276', // CPCB Dark Blue
      light: '#2e86c1',
      dark: '#0e2f44',
    },
    secondary: {
      main: '#e67e22', // CPCB Orange
      light: '#f39c12',
      dark: '#d35400',
    },
    success: {
      main: '#27ae60', // Good AQI
    },
    warning: {
      main: '#f1c40f', // Moderate AQI
    },
    error: {
      main: '#e74c3c', // Poor/Severe AQI
    },
    info: {
      main: '#8e44ad', // Very Poor (purple)
    },
    background: {
      default: '#f4f6f9',
      paper: '#ffffff',
    },
    text: {
      primary: '#2c3e50',
      secondary: '#7f8c8d',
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
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          border: '1px solid #dce1e8',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 12px rgba(0,0,0,0.1)',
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
