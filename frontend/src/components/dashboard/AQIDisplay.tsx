import { Card, CardContent, Typography, Box, Grid, Button, useTheme } from '@mui/material';
import { useTranslation } from '../../hooks/useTranslation';
import { getAqiColor } from '../../theme/theme';
import { motion } from 'framer-motion';
import { ArrowForward } from '@mui/icons-material';

export default function AQIDisplay({ data, locationName = 'Mumbai' }: { data: any, locationName?: string }) {
  const translatedNoData = useTranslation("No data available");
  const translatedYourLocation = useTranslation("YOUR LOCATION");
  const translatedViewFull = useTranslation("View Full Station Details");
  const translatedCategory = useTranslation(data?.category || 'Unknown');
  const theme = useTheme();

  if (!data) return <Card sx={{ height: '100%' }}><CardContent>{translatedNoData}</CardContent></Card>;

  const aqiColor = getAqiColor(data.aqi);
  const maxAqi = 500;
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(data.aqi, maxAqi) / maxAqi) * circumference;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box>
            <Typography color="text.secondary" variant="subtitle2" sx={{ letterSpacing: '0.05em' }}>
              {translatedYourLocation}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, mt: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              {locationName}
              <Box component="span" sx={{ fontSize: '0.45em', bgcolor: 'primary.main', color: 'white', px: 1, py: 0.5, borderRadius: 1, fontWeight: 'bold' }}>
                Powered by ML
              </Box>
            </Typography>
          </Box>
          <Box sx={{ px: 1.5, py: 0.5, borderRadius: 1.5, bgcolor: `${aqiColor}15`, color: aqiColor, border: `1px solid ${aqiColor}30`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>Severity</Typography>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>
              {translatedCategory}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          {/* Circular Gauge */}
          <Box sx={{ position: 'relative', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="120" height="120" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
              <circle
                cx="60" cy="60" r={radius}
                fill="none"
                stroke={theme.palette.divider}
                strokeWidth="8"
              />
              <motion.circle
                cx="60" cy="60" r={radius}
                fill="none"
                stroke={aqiColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <Box sx={{ textAlign: 'center', zIndex: 1 }}>
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1 }}>
                {data.aqi}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                AQI
              </Typography>
            </Box>
          </Box>

          {/* Pollutant Grid */}
          <Box sx={{ ml: 4, flex: 1 }}>
            <Grid container spacing={2}>
              {[
                { label: 'PM2.5', value: data.pm25 },
                { label: 'PM10', value: data.pm10 },
                { label: 'NO2', value: data.no2 },
                { label: 'O3', value: data.o3 }
              ].map((pollutant) => (
                <Grid size={{ xs: 6 }} key={pollutant.label}>
                  <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'background.default', border: `1px solid ${theme.palette.divider}` }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{pollutant.label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>{pollutant.value.toFixed(1)} <span style={{ fontSize: '0.7em', color: theme.palette.text.secondary }}>μg/m³</span></Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        <Box sx={{ mt: 'auto' }}>
          <Button 
            variant="text" 
            color="inherit" 
            endIcon={<ArrowForward />} 
            sx={{ fontWeight: 600, color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: 'transparent' } }}
          >
            {translatedViewFull}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
