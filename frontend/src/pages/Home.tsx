import { Box, Typography, Grid, Card, CardContent, Button, Divider, Chip, CircularProgress } from '@mui/material';
import { Warning, DirectionsCar, Map, Notifications } from '@mui/icons-material';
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
import { getAqiColor } from '../theme/theme';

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
          <Grid size={{ xs: 12, md: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <AQIDisplay data={data?.current} locationName={translatedCity} />
          </Grid>
          
          <Grid size={{ xs: 12, md: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography color="text.secondary" variant="subtitle2" sx={{ letterSpacing: '0.05em' }}>
                  {translatedCityAQI}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, mt: 2, mb: 3 }}>
                  <Typography variant="h2" sx={{ fontWeight: 800, lineHeight: 1, color: 'text.primary' }}>{data?.current?.aqi || '--'}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5, color: data?.current?.trendPercentage <= 0 ? 'success.main' : 'error.main' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {data?.current?.trendPercentage <= 0 ? '▼' : '▲'} {Math.abs(data?.current?.trendPercentage || 0)}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5, fontWeight: 500 }}>
                      {translatedVsYesterday}
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ mb: 'auto' }}>
                  <Box sx={{ px: 1.5, py: 0.5, bgcolor: data?.current?.aqi ? `${getAqiColor(data.current.aqi)}15` : 'action.hover', color: data?.current?.aqi ? getAqiColor(data.current.aqi) : 'text.secondary', borderRadius: 1.5, display: 'inline-block', border: `1px solid ${data?.current?.aqi ? getAqiColor(data.current.aqi) : 'transparent'}30` }}>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{translatedCategory}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, p: 2, bgcolor: 'background.default', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{translatedWeather}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>{translatedCondition} ({data?.weather?.temperature || '--'}°C)</Typography>
                  </Box>
                  <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{translatedHumidity}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>{data?.weather?.humidity || '--'}%</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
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
          <Grid size={{ xs: 12, lg: 8 }} component={motion.div} variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}>
            <TrendChart data={data?.forecast || []} />
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}>
            <PollutantBreakdown data={data?.current} />
          </Grid>
        </Grid>

        {/* Section D, E, F: Bottom Row */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ height: 4, width: '100%', bgcolor: data?.current?.aqi > 100 ? 'warning.main' : 'success.main' }} />
              <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: data?.current?.aqi > 100 ? 'warning.50' : 'success.50', color: data?.current?.aqi > 100 ? 'warning.main' : 'success.main', display: 'flex' }}>
                    <Warning fontSize="small" />
                  </Box>
                  {tHealthAdvisory}
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: data?.current?.aqi > 100 ? 'warning.main' : 'success.main', px: 1.5, py: 0.5, bgcolor: data?.current?.aqi > 100 ? 'warning.50' : 'success.50', borderRadius: 1.5, display: 'inline-block' }}>
                    {data?.current?.category?.toUpperCase()}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line', color: 'text.secondary', lineHeight: 1.7, fontWeight: 500 }}>
                  {translatedAdvisory}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid size={{ xs: 12, md: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, color: 'text.primary' }}>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'primary.50', color: 'primary.main', display: 'flex' }}>
                    <DirectionsCar fontSize="small" />
                  </Box>
                  {tRouteRecs}
                </Typography>
                
                <Box sx={{ mb: 2, p: 2, bgcolor: 'success.50', borderRadius: 3, border: '1px solid', borderColor: 'success.100', transition: 'all 0.2s ease', '&:hover': { bgcolor: 'success.100', transform: 'translateY(-2px)' } }}>
                  <Typography variant="subtitle2" sx={{ color: 'success.700', fontWeight: 800, mb: 0.5 }}>{tGreenRoute}</Typography>
                  <Typography variant="caption" color="success.600" sx={{ fontWeight: 600, display: 'block' }}>{tDist1}</Typography>
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip label="AQI: 65" size="small" sx={{ bgcolor: 'success.500', color: 'white', fontWeight: 700, borderRadius: 1.5 }} />
                    <Button size="small" variant="text" color="success" sx={{ fontWeight: 700, px: 2, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }} onClick={() => navigate('/routes')}>{tView}</Button>
                  </Box>
                </Box>
                <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 3, border: '1px solid', borderColor: 'divider', transition: 'all 0.2s ease', '&:hover': { bgcolor: 'action.hover', transform: 'translateY(-2px)' } }}>
                  <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 800, mb: 0.5 }}>{tShortestRoute}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>{tDist2}</Typography>
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip label="AQI: 95" size="small" color="warning" sx={{ fontWeight: 700, borderRadius: 1.5 }} />
                    <Button size="small" variant="text" color="inherit" sx={{ fontWeight: 700, px: 2, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }} onClick={() => navigate('/routes')}>{tView}</Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} component={motion.div} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, color: 'text.primary' }}>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'error.50', color: 'error.main', display: 'flex' }}>
                    <Notifications fontSize="small" />
                  </Box>
                  {tRecentAlerts}
                </Typography>
                
                <Box sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: data?.current?.aqi > 150 ? 'error.200' : 'warning.200', bgcolor: data?.current?.aqi > 150 ? 'error.50' : 'warning.50', display: 'flex', gap: 2 }}>
                  <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <Warning color={data?.current?.aqi > 150 ? 'error' : 'warning'} fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}>{tCurrentAlert}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontWeight: 500 }}>
                      {`AQI is currently ${data?.current?.aqi}. ${data?.ai_enhanced?.health_advisory?.split('.')[0] || ''}.`}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>
    </Box>
  );
}
