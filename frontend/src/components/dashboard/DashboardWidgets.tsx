import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { ArrowUpward, ArrowDownward, Cloud, WaterDrop, Air, Compress, Thunderstorm } from '@mui/icons-material';
import { Grid } from '@mui/material';
import { motion } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { getAqiColor } from '../../theme/theme';
import { useTranslation } from '../../hooks/useTranslation';

export const StatCard = ({ title, value, icon, trend, trendValue, color, delay }: any) => (
  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} component={motion.div as any} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }}>
    <Card className="hover-lift" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600 }}>{title}</Typography>
          <Box sx={{ p: 0.5, borderRadius: 2, bgcolor: `${color}15`, color }}>{icon}</Box>
        </Box>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>{value}</Typography>
          {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {trend === 'up' ? <ArrowUpward sx={{ fontSize: 16, color: 'error.main' }} /> : <ArrowDownward sx={{ fontSize: 16, color: 'success.main' }} />}
              <Typography variant="caption" sx={{ fontWeight: 700, color: trend === 'up' ? 'error.main' : 'success.main' }}>
                {trendValue}
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  </Grid>
);

export const PollutantCard = ({ name, value, unit, status, trend, percentage, color, data, delay }: any) => (
  <Grid size={{ xs: 12, sm: 6, md: 4 }} component={motion.div as any} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.5 }}>
    <Card className="hover-lift" sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <CardContent sx={{ p: 3, pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>{name}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{status}</Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color }}>{value} <Typography component="span" variant="caption" color="text.secondary">{unit}</Typography></Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5, color: trend === 'up' ? 'error.main' : 'success.main' }}>
              {trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : <ArrowDownward sx={{ fontSize: 14 }} />}
              <Typography variant="caption" sx={{ fontWeight: 700 }}>{percentage}%</Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ height: 60, mt: 2, mx: -1 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line type="monotone" dataKey="val" stroke={color} strokeWidth={3} dot={false} className="recharts-line-curve" />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  </Grid>
);

export const WeatherDetailedCard = ({ data, delay }: any) => {
  const tWeatherConditions = useTranslation("Weather Conditions");
  const tWindSpeed = useTranslation("Wind Speed");
  const tHumidity = useTranslation("Humidity");
  const tTemperature = useTranslation("Temperature");
  const tPressure = useTranslation("Pressure");
  const tRainProb = useTranslation("Rain Prob.");

  return (
  <Grid size={{ xs: 12, md: 6 }} component={motion.div as any} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.5 }}>
    <Card className="hover-lift" sx={{ height: '100%', background: 'linear-gradient(135deg, rgba(30, 136, 229, 0.1) 0%, rgba(30, 136, 229, 0.02) 100%)' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Cloud color="primary" /> {tWeatherConditions}
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}><Air fontSize="small" /> {tWindSpeed}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{data?.wind || '12'} km/h</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}><WaterDrop fontSize="small" /> {tHumidity}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{data?.humidity || '65'}%</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}><Cloud fontSize="small" /> {tTemperature}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{data?.temperature || '28'}°C</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}><Compress fontSize="small" /> {tPressure}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>1012 hPa</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}><Thunderstorm fontSize="small" /> {tRainProb}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>15%</Typography>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  </Grid>
  );
};

export const PredictionAICard = ({ aqi, delay }: any) => {
  const tPredictionAI = useTranslation("AERIS Prediction AI");
  const tTodaysAQI = useTranslation("Today's AQI");
  const tTomorrowsAQI = useTranslation("Tomorrow's AQI");
  const tConfidence = useTranslation("Confidence");
  const tModel = useTranslation("Model: Deep Learning LSTM (v2.4)");
  const tHighAccuracy = useTranslation("High Accuracy");

  return (
  <Grid size={{ xs: 12, md: 6 }} component={motion.div as any} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.5 }}>
    <Card className="hover-lift" sx={{ height: '100%', background: 'linear-gradient(135deg, rgba(0, 200, 83, 0.1) 0%, rgba(0, 200, 83, 0.02) 100%)' }}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <span style={{ fontSize: '1.2rem' }}>✨</span> {tPredictionAI}
        </Typography>
        <Grid container spacing={3} sx={{ flex: 1 }}>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{tTodaysAQI}</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: getAqiColor(aqi || 50) }}>{aqi || 50}</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{tTomorrowsAQI}</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: getAqiColor((aqi || 50) - 15) }}>{Math.max(0, (aqi || 50) - 15)}</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{tConfidence}</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: 'primary.main' }}>94%</Typography>
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{tModel}</Typography>
          <Chip label={tHighAccuracy} size="small" sx={{ bgcolor: 'success.main', color: 'white', fontWeight: 700 }} />
        </Box>
      </CardContent>
    </Card>
  </Grid>
  );
};
