import { Box, Typography, Grid, Card, CardContent, Button, Divider, Chip, List, ListItem, ListItemIcon, ListItemText, CircularProgress } from '@mui/material';
import { Warning, DirectionsCar, Map } from '@mui/icons-material';
import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import AQIDisplay from '../components/dashboard/AQIDisplay';
import TrendChart from '../components/dashboard/TrendChart';
import PollutantBreakdown from '../components/dashboard/PollutantBreakdown';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LanguageContext } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { motion } from 'framer-motion';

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
      }).catch(_err => {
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
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      {/* Dynamic Pulse Animation Styles */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(46, 204, 113, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
          }
        `}
      </style>

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
        <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, background: 'linear-gradient(45deg, #1a5276, #3498db)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {translatedDashboardOverview}
            </Typography>
            <Typography variant="body1" color="textSecondary" sx={{ fontWeight: 500 }}>
              {translatedRealtime} <Typography component="span" sx={{ fontWeight: 'bold' }} color="secondary">{translatedCity}</Typography>
            </Typography>
          </Box>
          <Box sx={{ bgcolor: 'background.paper', px: 2, py: 1, borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#2ecc71', animation: 'pulse 2s infinite' }} />
              {translatedLastUpdated}: {new Date(data?.location?.timestamp || Date.now()).toLocaleTimeString()}
            </Typography>
          </Box>
        </Box>
      </motion.div>

      {/* Grid container with stagger */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } }
        }}
        initial="hidden"
        animate="show"
      >
        {/* Section A: AQI Overview Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <AQIDisplay data={data?.current} locationName={translatedCity} />
          </Grid>
          
          <Grid item xs={12} md={4} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, #3498db, #2ecc71)' }} />
              <CardContent sx={{ p: 3 }}>
                <Typography color="textSecondary" gutterBottom variant="overline" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                  {translatedCityAQI}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, mt: 1 }}>
                  <Chip label={data?.current?.aqi || '--'} color="warning" sx={{ mr: 1.5, fontSize: '1.2rem', height: 36, borderRadius: 2, fontWeight: 700 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>{translatedCategory}</Typography>
                  <Typography variant="body2" sx={{ ml: 'auto', color: 'error.main', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <span style={{ fontSize: '1.2rem' }}>↑</span> {data?.current?.trendPercentage || 0}% {translatedVsYesterday}
                  </Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="caption" color="textSecondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>{translatedWeather}</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>{translatedCondition} ({data?.weather?.temperature || '--'}°C)</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" color="textSecondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>{translatedHumidity}</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>{data?.weather?.humidity || '--'}%</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', borderRadius: 4, bgcolor: 'primary.main', color: 'white' }}>
              <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Typography gutterBottom variant="overline" sx={{ fontWeight: 700, letterSpacing: 1, opacity: 0.8 }}>
                  {translatedQuickActions}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 'auto' }}>
                  <Button variant="contained" color="secondary" startIcon={<DirectionsCar />} onClick={() => navigate('/routes')} sx={{ py: 1.5, borderRadius: 2, fontWeight: 600, boxShadow: '0 4px 14px rgba(0,0,0,0.2)' }}>
                    {translatedPlanRoute}
                  </Button>
                  <Button variant="outlined" startIcon={<Map />} onClick={() => navigate('/map')} sx={{ py: 1.5, borderRadius: 2, fontWeight: 600, color: 'white', borderColor: 'rgba(255,255,255,0.5)', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                    {translatedViewMap}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Section B & C: Charts */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} lg={8} component={motion.div} variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}>
            <TrendChart data={data?.forecast || []} />
          </Grid>
          <Grid item xs={12} lg={4} component={motion.div} variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}>
            <PollutantBreakdown data={data?.current} />
          </Grid>
        </Grid>

        {/* Section D, E, F: Bottom Row */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', borderRadius: 4, borderTop: `6px solid ${data?.current?.aqi > 100 ? '#f1c40f' : '#27ae60'}` }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Warning sx={{ color: data?.current?.aqi > 100 ? '#f1c40f' : '#27ae60' }} />
                  {tHealthAdvisory}
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: data?.current?.aqi > 100 ? '#f39c12' : '#27ae60', mb: 1.5, px: 1.5, py: 0.5, bgcolor: data?.current?.aqi > 100 ? 'rgba(243, 156, 18, 0.1)' : 'rgba(39, 174, 96, 0.1)', borderRadius: 1, display: 'inline-block' }}>
                  {data?.current?.category?.toUpperCase()}
                </Typography>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line', color: 'text.secondary', lineHeight: 1.6 }}>
                  {translatedAdvisory}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={4} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', borderRadius: 4 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ fontWeight: 700 }}>
                  {tRouteRecs}
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ mb: 2, p: 2, bgcolor: 'rgba(39, 174, 96, 0.05)', borderRadius: 2, border: '1px solid rgba(39, 174, 96, 0.2)', transition: 'all 0.2s ease', '&:hover': { bgcolor: 'rgba(39, 174, 96, 0.1)', borderColor: '#27ae60' } }}>
                  <Typography variant="subtitle2" sx={{ color: '#27ae60', fontWeight: 700, mb: 0.5 }}>{tGreenRoute}</Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 500, display: 'block' }}>{tDist1}</Typography>
                  <Box sx={{ mt: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip label="AQI: 65" size="small" sx={{ bgcolor: '#27ae60', color: 'white', fontWeight: 600 }} />
                    <Button size="small" variant="text" sx={{ fontWeight: 600 }} onClick={() => navigate('/routes')}>{tView}</Button>
                  </Box>
                </Box>
                <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', transition: 'all 0.2s ease', '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' } }}>
                  <Typography variant="subtitle2" color="textPrimary" sx={{ fontWeight: 700, mb: 0.5 }}>{tShortestRoute}</Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 500, display: 'block' }}>{tDist2}</Typography>
                  <Box sx={{ mt: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip label="AQI: 95" size="small" color="warning" sx={{ fontWeight: 600 }} />
                    <Button size="small" variant="text" sx={{ fontWeight: 600 }} onClick={() => navigate('/routes')}>{tView}</Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', borderRadius: 4 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ fontWeight: 700 }}>
                  {tRecentAlerts}
                </Typography>
                <Divider sx={{ my: 2 }} />
                <List sx={{ pt: 0 }}>
                  <ListItem alignItems="flex-start" sx={{ px: 0, py: 1 }}>
                    <ListItemIcon sx={{ minWidth: 48 }}>
                      <Box sx={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: data?.current?.aqi > 150 ? 'rgba(231, 76, 60, 0.1)' : 'rgba(241, 196, 15, 0.1)' }}>
                        <Warning color={data?.current?.aqi > 150 ? 'error' : 'warning'} />
                      </Box>
                    </ListItemIcon>
                    <ListItemText 
                      primary={<Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary' }}>{tCurrentAlert}</Typography>}
                      secondary={<Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary', lineHeight: 1.5 }}>{`AQI is currently ${data?.current?.aqi}. ${data?.ai_enhanced?.health_advisory?.split('.')[0] || ''}.`}</Typography>}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>
    </Box>
  );
}
