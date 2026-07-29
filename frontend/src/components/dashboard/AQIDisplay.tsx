import { Card, CardContent, Typography, Box, Grid, Button } from '@mui/material';
import { useTranslation } from '../../hooks/useTranslation';

export default function AQIDisplay({ data, locationName = 'Mumbai' }: { data: any, locationName?: string }) {
  const translatedNoData = useTranslation("No data available");
  const translatedYourLocation = useTranslation("YOUR LOCATION");
  const translatedViewFull = useTranslation("View Full Station Details");
  const translatedCategory = useTranslation(data?.category || 'Unknown');

  if (!data) return <Card sx={{ height: '100%' }}><CardContent>{translatedNoData}</CardContent></Card>;

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return '#27ae60';
    if (aqi <= 100) return '#f1c40f';
    if (aqi <= 200) return '#e67e22';
    if (aqi <= 300) return '#e74c3c';
    return '#8e44ad';
  };

  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ height: 6, width: '100%', bgcolor: getAQIColor(data.aqi), position: 'absolute', top: 0, left: 0 }} />
      
      <CardContent sx={{ pt: 3 }}>
        <Typography color="textSecondary" gutterBottom variant="overline">
          {translatedYourLocation} ({locationName})
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mt: 1, mb: 2 }}>
          <Box sx={{ 
            bgcolor: getAQIColor(data.aqi), 
            color: data.aqi <= 100 ? '#000' : '#fff',
            borderRadius: 2, 
            px: 2, 
            py: 1, 
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }} className="aqi-badge">
            <Typography variant="h3" sx={{ fontWeight: 700, lineHeight: 1 }}>{data.aqi}</Typography>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>{translatedCategory}</Typography>
          </Box>
          
          <Box sx={{ ml: 3, flex: 1 }}>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">PM2.5</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{data.pm25.toFixed(1)} μg/m³</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">PM10</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{data.pm10.toFixed(1)} μg/m³</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">NO2</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{data.no2.toFixed(1)} μg/m³</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="textSecondary">O3</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{data.o3.toFixed(1)} μg/m³</Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
        
        <Button variant="outlined" color="primary" size="small" fullWidth sx={{ mt: 1 }}>
          {translatedViewFull}
        </Button>
      </CardContent>
    </Card>
  );
}
