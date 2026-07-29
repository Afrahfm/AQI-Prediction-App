import { Box, Typography, Grid, Card, CardContent, Button, Divider, Chip, List, ListItem, ListItemIcon, ListItemText, CircularProgress } from '@mui/material';
import { Warning, DirectionsCar, Map } from '@mui/icons-material';
import { useState, useEffect } from 'react';
import api from '../services/api';
import AQIDisplay from '../components/dashboard/AQIDisplay';
import TrendChart from '../components/dashboard/TrendChart';
import PollutantBreakdown from '../components/dashboard/PollutantBreakdown';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

const CITY_COORDINATES: Record<string, { lat: number, lng: number }> = {
  'Mumbai': { lat: 19.0760, lng: 72.8777 },
  'Delhi': { lat: 28.7041, lng: 77.1025 },
  'Bangalore': { lat: 12.9716, lng: 77.5946 },
  'Chennai': { lat: 13.0827, lng: 80.2707 },
  'Coimbatore': { lat: 11.0168, lng: 76.9558 },
  'Pune': { lat: 18.5204, lng: 73.8567 },
  'Hyderabad': { lat: 17.3850, lng: 78.4867 },
  'Kolkata': { lat: 22.5726, lng: 88.3639 },
  'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
};

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { language, translate } = useContext(LanguageContext);
  const [translatedAdvisory, setTranslatedAdvisory] = useState<string>('');
  
  const locationName = user?.location || 'Mumbai';
  
  const getCoordinates = (city: string) => {
    const cleanCity = (city || '').trim().toLowerCase();
    const key = Object.keys(CITY_COORDINATES).find(k => k.toLowerCase() === cleanCity);
    return key ? CITY_COORDINATES[key] : CITY_COORDINATES['Mumbai'];
  };

  const coords = getCoordinates(locationName);
  const displayLocation = Object.keys(CITY_COORDINATES).find(k => k.toLowerCase() === (locationName || '').trim().toLowerCase()) || locationName;

  useEffect(() => {
    const fetchAQI = async () => {
      try {
        const response = await api.get(`/aqi/current?lat=${coords.lat}&lng=${coords.lng}`);
        setData(response.data);
      } catch (error) {
        console.error('Error fetching AQI:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAQI();
    const interval = setInterval(fetchAQI, 300000);
    return () => clearInterval(interval);
  }, [coords.lat, coords.lng]);

  const translatedQuickActions = useTranslation("Quick Actions");
  const translatedVsYesterday = useTranslation("vs Yesterday");
  const translatedWeather = useTranslation("Weather");
  const translatedHumidity = useTranslation("Humidity");
  const translatedCity = useTranslation(data?.location?.city || displayLocation);
  const translatedCategory = useTranslation(data?.current?.category || 'Unknown');
  const translatedCondition = useTranslation(data?.weather?.condition || '--');
  const translatedDashboardOverview = useTranslation("Dashboard Overview");
  const translatedRealtime = useTranslation("Real-time Environmental Intelligence for");
  const translatedLastUpdated = useTranslation("Last updated");
  const translatedCityAQI = useTranslation("CITY AIR QUALITY INDEX");
  const translatedPlanRoute = useTranslation("Plan Clean Route");
  const translatedViewMap = useTranslation("View Pollution Map");

  const tHealthAdvisory = useTranslation("Health Advisory (AI)");
  const tRouteRecs = useTranslation("🚗 Route Recommendations");
  const tGreenRoute = useTranslation("Green Route (Lower Pollution)");
  const tDist1 = useTranslation("Dist: 8.2 km | Time: 25 min");
  const tView = useTranslation("View");
  const tShortestRoute = useTranslation("Shortest Route");
  const tDist2 = useTranslation("Dist: 7.5 km | Time: 22 min");
  const tRecentAlerts = useTranslation("🚨 Recent Alerts");
  const tCurrentAlert = useTranslation("Current AQI Alert");

  useEffect(() => {
    const originalText = data?.ai_enhanced?.health_advisory || 'General public can continue normal outdoor activities.';
    if (language === 'en-IN') {
      setTranslatedAdvisory(originalText);
    } else {
      translate(originalText).then((res) => {
        setTranslatedAdvisory(res);
      }).catch(err => {
        setTranslatedAdvisory(originalText);
      });
    }
  }, [data?.ai_enhanced?.health_advisory, language, translate]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: 'background.default' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, p: 3, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 0.5 }}>
            {translatedDashboardOverview}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {translatedRealtime} {translatedCity}
          </Typography>
        </Box>
        <Typography variant="body2" color="textSecondary">
          {translatedLastUpdated}: {new Date(data?.location?.timestamp || Date.now()).toLocaleTimeString()}
        </Typography>
      </Box>

      {/* Section A: AQI Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <AQIDisplay data={data?.current} locationName={translatedCity} />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom variant="overline">
                {translatedCityAQI} ({translatedCity})
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Chip label={data?.current?.aqi || '--'} color="warning" sx={{ mr: 1, fontSize: '1.2rem', height: 32, borderRadius: 1 }} />
                <Typography variant="h6">{translatedCategory}</Typography>
                <Typography variant="body2" sx={{ ml: 'auto', color: 'error.main' }}>
                  ↑ {data?.current?.trendPercentage || 0}% {translatedVsYesterday}
                </Typography>
              </Box>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                {translatedWeather}: {translatedCondition} ({data?.weather?.temperature || '--'}°C)
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {translatedHumidity}: {data?.weather?.humidity || '--'}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom variant="overline">
                {translatedQuickActions}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
                <Button variant="contained" color="secondary" startIcon={<DirectionsCar />} onClick={() => navigate('/routes')}>
                  {translatedPlanRoute}
                </Button>
                <Button variant="outlined" startIcon={<Map />} onClick={() => navigate('/map')}>
                  {translatedViewMap}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Section B & C: Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <TrendChart data={data?.forecast || []} />
        </Grid>
        <Grid item xs={12} lg={4}>
          <PollutantBreakdown data={data?.current} />
        </Grid>
      </Grid>

      {/* Section D, E, F: Bottom Row */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderTop: `4px solid ${data?.current?.aqi > 100 ? '#f1c40f' : '#27ae60'}` }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                <Warning sx={{ verticalAlign: 'middle', mr: 1, color: data?.current?.aqi > 100 ? '#f1c40f' : '#27ae60' }} />
                {tHealthAdvisory}
              </Typography>
              <Divider sx={{ my: 1 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: data?.current?.aqi > 100 ? '#f39c12' : '#27ae60', mb: 1 }}>
                {data?.current?.category?.toUpperCase()}
              </Typography>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                {translatedAdvisory}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                {tRouteRecs}
              </Typography>
              <Divider sx={{ my: 1 }} />
              <Box sx={{ mb: 2, p: 1.5, bgcolor: 'rgba(39, 174, 96, 0.1)', borderRadius: 1, border: '1px solid #27ae60' }}>
                <Typography variant="subtitle2" sx={{ color: '#27ae60', fontWeight: 600 }}>{tGreenRoute}</Typography>
                <Typography variant="caption" display="block">{tDist1}</Typography>
                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip label="AQI: 65" size="small" sx={{ bgcolor: '#ffff00' }} />
                  <Button size="small" onClick={() => navigate('/routes')}>{tView}</Button>
                </Box>
              </Box>
              <Box sx={{ p: 1.5, bgcolor: '#f4f6f9', borderRadius: 1 }}>
                <Typography variant="subtitle2" color="textPrimary">{tShortestRoute}</Typography>
                <Typography variant="caption" display="block">{tDist2}</Typography>
                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip label="AQI: 95" size="small" sx={{ bgcolor: '#ffff00' }} />
                  <Button size="small" onClick={() => navigate('/routes')}>{tView}</Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                {tRecentAlerts}
              </Typography>
              <Divider sx={{ my: 1 }} />
              <List>
                <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <Warning color={data?.current?.aqi > 150 ? 'error' : 'warning'} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={<Typography variant="subtitle2">{tCurrentAlert}</Typography>}
                    secondary={<Typography variant="caption">{`AQI is currently ${data?.current?.aqi}. ${data?.ai_enhanced?.health_advisory?.split('.')[0] || ''}`}</Typography>}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
