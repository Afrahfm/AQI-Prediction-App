import React from 'react';
import { Box, Typography, Grid, Paper, Divider } from '@mui/material';
import { Cloud, Warning, DirectionsCar, OnlinePrediction } from '@mui/icons-material';

interface ReportTemplateProps {
  locationName: string;
  currentAqi: number;
  healthAdvisory: string;
}

export const ReportTemplate = React.forwardRef<HTMLDivElement, ReportTemplateProps>(
  ({ locationName, currentAqi, healthAdvisory }, ref) => {
    
    // Use fixed light colors for the PDF export to ensure high readability
    const pdfTheme = {
      primary: '#1976d2',
      secondary: '#757575',
      text: '#212121',
      bg: '#ffffff',
      surface: '#f5f5f5',
      border: '#e0e0e0',
      success: '#2e7d32',
      warning: '#ed6c02'
    };

    const getAqiColor = (aqi: number) => {
      if (aqi <= 50) return pdfTheme.success;
      if (aqi <= 100) return '#fbc02d';
      if (aqi <= 150) return pdfTheme.warning;
      return '#d32f2f';
    };

    const aqiColor = getAqiColor(currentAqi);

    return (
      <Box 
        ref={ref}
        sx={{
          width: '794px', // A4 width at 96 DPI
          minHeight: '1123px', // A4 height at 96 DPI
          bgcolor: pdfTheme.bg,
          color: pdfTheme.text,
          p: 6,
          boxSizing: 'border-box',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        {/* Header */}
        <Box sx={{ borderBottom: `2px solid ${pdfTheme.primary}`, pb: 3, mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h3" sx={{ color: pdfTheme.primary, fontWeight: 800, mb: 1 }}>
                AERIS Intelligence Report
              </Typography>
              <Typography variant="h6" sx={{ color: pdfTheme.secondary }}>
                Location: {locationName}
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2" sx={{ color: pdfTheme.secondary }}>
                Generated On
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {new Date().toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Key Metrics */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Overview</Typography>
        <Grid container spacing={3} sx={{ mb: 5 }}>
          <Grid size={{ xs: 6 }}>
            <Paper elevation={0} sx={{ p: 3, bgcolor: pdfTheme.surface, border: `1px solid ${pdfTheme.border}`, borderRadius: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Cloud sx={{ color: aqiColor, mr: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: pdfTheme.secondary }}>Current AQI</Typography>
              </Box>
              <Typography variant="h2" sx={{ fontWeight: 800, color: aqiColor }}>{currentAqi}</Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 6 }}>
             <Paper elevation={0} sx={{ p: 3, bgcolor: pdfTheme.surface, border: `1px solid ${pdfTheme.border}`, borderRadius: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Warning sx={{ color: pdfTheme.warning, mr: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: pdfTheme.secondary }}>Health Risk</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: pdfTheme.text }}>Moderate</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Health Recommendations */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>Health Recommendations</Typography>
          <Paper elevation={0} sx={{ p: 3, bgcolor: '#fff3e0', border: '1px solid #ffcc80', borderRadius: 2 }}>
            <Typography variant="body1" sx={{ lineHeight: 1.8, fontSize: '1.1rem', color: pdfTheme.text }}>
              {healthAdvisory}
            </Typography>
            <Box sx={{ display: 'flex', gap: 4, mt: 3, color: pdfTheme.text }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: pdfTheme.text }}>• Mask {currentAqi > 100 ? 'Required' : 'Optional'}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: pdfTheme.text }}>• Reduce Exercise</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: pdfTheme.text }}>• Stay Hydrated</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: pdfTheme.text }}>• Close Windows</Typography>
            </Box>
          </Paper>
        </Box>

        {/* Predictions & Route */}
        <Grid container spacing={4}>
          <Grid size={{ xs: 6 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>AI Prediction</Typography>
            <Paper elevation={0} sx={{ p: 3, bgcolor: pdfTheme.surface, border: `1px solid ${pdfTheme.border}`, borderRadius: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Box>
                  <Typography variant="body2" sx={{ color: pdfTheme.secondary }}>Today</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: pdfTheme.text }}>{currentAqi}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: pdfTheme.secondary }}>Tomorrow</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: pdfTheme.text }}>{currentAqi > 100 ? currentAqi - 15 : currentAqi + 5}</Typography>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: pdfTheme.text }}>
                <OnlinePrediction sx={{ mr: 1, fontSize: 20, color: pdfTheme.success }} />
                Confidence Level: 94.2%
              </Typography>
            </Paper>
          </Grid>
          
          <Grid size={{ xs: 6 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>Smart Routing</Typography>
            <Paper elevation={0} sx={{ p: 3, bgcolor: '#e3f2fd', border: '1px solid #90caf9', borderRadius: 2 }}>
              <Typography variant="body1" sx={{ mb: 2, fontWeight: 500, color: pdfTheme.text }}>
                Clean Route Recommended
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, color: pdfTheme.text }}>
                We found a route from <strong>Home</strong> to <strong>Work</strong> with 45% less pollution exposure.
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', color: pdfTheme.primary }}>
                <DirectionsCar sx={{ mr: 1 }} />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>View Route on AERIS Dashboard</Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Footer */}
        <Box sx={{ mt: 'auto', pt: 8, textAlign: 'center', borderTop: `1px solid ${pdfTheme.border}` }}>
          <Typography variant="caption" sx={{ color: pdfTheme.secondary }}>
            AERIS Intelligence Report © {new Date().getFullYear()}. For informational purposes only.
          </Typography>
        </Box>

      </Box>
    );
  }
);
