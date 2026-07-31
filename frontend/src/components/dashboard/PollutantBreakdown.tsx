import { Card, CardContent, Typography, Box, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import { getAqiColor } from '../../theme/theme';
import { useTranslation } from '../../hooks/useTranslation';

interface PollutantBreakdownProps {
  data?: any;
}

export default function PollutantBreakdown({ data }: PollutantBreakdownProps) {
  const translatedTitle = useTranslation("🏭 POLLUTANT BREAKDOWN");
  
  const pollutants = data ? [
    { name: 'PM2.5', value: data.pm25 || 0, max: 250, categoryAqiEquivalent: data.pm25 > 50 ? 150 : data.pm25 > 25 ? 85 : 40 },
    { name: 'PM10', value: data.pm10 || 0, max: 400, categoryAqiEquivalent: data.pm10 > 100 ? 150 : data.pm10 > 50 ? 85 : 40 },
    { name: 'NO2', value: data.no2 || 0, max: 200, categoryAqiEquivalent: data.no2 > 40 ? 150 : data.no2 > 20 ? 85 : 40 },
    { name: 'O3', value: data.o3 || 0, max: 200, categoryAqiEquivalent: data.o3 > 100 ? 150 : data.o3 > 50 ? 85 : 40 },
    { name: 'CO', value: data.co || 0.8, max: 10, categoryAqiEquivalent: 40 },
  ] : [];

  return (
    <Card sx={{ height: '100%', borderRadius: 4, boxShadow: '0 8px 32px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Typography variant="h6" gutterBottom color="primary" sx={{ fontWeight: 700, mb: 3 }}>
          {translatedTitle}
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {pollutants.map((entry, index) => {
            const percentage = Math.min((entry.value / entry.max) * 100, 100);
            const color = getAqiColor(entry.categoryAqiEquivalent);
            
            return (
              <Box key={entry.name}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5, alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                    {entry.name}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: color }}>
                    {entry.value.toFixed(1)} <Typography component="span" variant="caption" color="text.secondary">μg/m³</Typography>
                  </Typography>
                </Box>
                <Tooltip title={`${entry.name}: ${entry.value.toFixed(1)} μg/m³`} arrow placement="top">
                  <Box sx={{ width: '100%', height: 12, bgcolor: '#f0f2f5', borderRadius: 6, overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                      style={{
                        height: '100%',
                        backgroundColor: color,
                        borderRadius: 6,
                        boxShadow: `0 0 10px ${color}80`
                      }}
                    />
                  </Box>
                </Tooltip>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
