import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Tabs, Tab, CircularProgress, IconButton } from '@mui/material';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MyLocation, FavoriteBorder, Share, Cloud, Air, WaterDrop, WbSunny } from '@mui/icons-material';
import api from '../services/api';

const getAqiStatus = (aqi: number) => {
  if (aqi <= 50) return { text: 'Good', color: '#00C853', bg: 'linear-gradient(to right, #e8f5e9, #c8e6c9)' };
  if (aqi <= 100) return { text: 'Moderate', color: '#F9A825', bg: 'linear-gradient(to right, #fffde7, #fff59d)' };
  if (aqi <= 150) return { text: 'Poor', color: '#F97316', bg: 'linear-gradient(to right, #fff3e0, #ffcc80)' };
  if (aqi <= 200) return { text: 'Unhealthy', color: '#EF4444', bg: 'linear-gradient(to right, #ffebee, #ef9a9a)' };
  if (aqi <= 300) return { text: 'Severe', color: '#8B5CF6', bg: 'linear-gradient(to right, #f3e5f5, #ce93d8)' };
  return { text: 'Hazardous', color: '#9F1239', bg: 'linear-gradient(to right, #fce4ec, #f48fb1)' };
};

export default function Landing() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  const slogan = "Predict the Air. Protect Your Health.";
  const [displayedSlogan, setDisplayedSlogan] = useState("");
  const [typingKey, setTypingKey] = useState(0);

  useEffect(() => {
    let index = 0;
    setDisplayedSlogan(""); // Reset displayed text on replay
    const interval = setInterval(() => {
      setDisplayedSlogan(slogan.slice(0, index));
      index++;
      if (index > slogan.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [typingKey]);

  const fetchAqi = async () => {
    try {
      setLoading(true);
      // Coimbatore coordinates as default
      const res = await api.get('/aqi/public/current?lat=11.0168&lng=76.9558');
      setData(res.data);
    } catch (error) {
      console.error(error);
      // Mock data fallback if backend is not ready
      setData({
        location: { name: 'Coimbatore', region: 'Tamil Nadu', country: 'India' },
        current: {
          aqi: 58,
          category: 'Moderate'
        },
        weather: {
          temperature: 23,
          condition: 'Patchy rain nearby',
          humidity: 90,
          wind_speed: 20.5,
          uv_index: 0
        },
        ai_enhanced: {
          aqi: 58,
          pm25: 15.2,
          pm10: 18.4
        },
        timestamp: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAqi();
  }, []);

  if (loading || !data) {
    return <Box sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}><CircularProgress /></Box>;
  }

  // Map AQI calculation
  const pm25 = data.ai_enhanced?.pm25 || 15.2;
  const pm10 = data.ai_enhanced?.pm10 || 18.4;
  const displayAqi = Math.round(data.ai_enhanced?.aqi || data.current?.aqi || 58); 
  const status = getAqiStatus(displayAqi);

  const locationName = data.location?.name || 'Coimbatore';
  const locationRegion = data.location?.region || 'Tamil Nadu';
  const locationCountry = data.location?.country || 'India';
  const lastUpdated = data.timestamp ? new Date(data.timestamp).toLocaleString() : 'Just now';
  
  const temp = data.weather?.temperature || 23;
  const condition = data.weather?.condition || 'Clear';
  const humidity = data.weather?.humidity || 50;
  const wind = data.weather?.wind_speed || 10;
  const uv = data.weather?.uv_index || 0;

  return (
    <Box sx={{ position: 'relative', height: '100vh', width: '100vw', overflow: 'hidden', bgcolor: '#f4f6f8' }}>
      
      {/* Background Map */}
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        <MapContainer center={[11.0168, 76.9558]} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[11.0168, 76.9558]} />
        </MapContainer>
      </Box>

      {/* Floating Header */}
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #1E88E5, #00C853)' }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: '-0.02em' }}>AERIS</Typography>
        </Box>
        <Box>
          <a href="/login" style={{ textDecoration: 'none' }}>
            <Box sx={{ bgcolor: 'primary.main', color: 'white', px: 3, py: 1, borderRadius: 1, fontWeight: 600 }}>Login</Box>
          </a>
        </Box>
      </Box>

      {/* Floating Card Content */}
      <Box sx={{ position: 'absolute', bottom: { xs: 0, md: '10%' }, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 1000, zIndex: 20, px: 2 }}>
        
        {/* Slogan */}
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography
            variant="h3"
            onClick={() => setTypingKey(prev => prev + 1)}
            sx={{
              cursor: 'pointer',
              fontWeight: 800,
              color: 'primary.main',
              textShadow: '0 0 24px currentColor',
              fontSize: { xs: '1.75rem', md: '2.5rem' },
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '-0.02em',
              display: 'inline-block',
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                right: { xs: '-6px', md: '-10px' },
                top: '10%',
                bottom: '10%',
                width: { xs: '3px', md: '4px' },
                backgroundColor: 'primary.main',
                boxShadow: '0 0 10px currentColor',
                animation: 'blink 1s step-end infinite',
              },
              '@keyframes blink': {
                '0%, 100%': { opacity: 1 },
                '50%': { opacity: 0 },
              }
            }}
          >
            {displayedSlogan}
          </Typography>
        </Box>

        {/* Tabs inside white card */}
        <Box sx={{ bgcolor: 'white', borderTopLeftRadius: 16, borderTopRightRadius: 16, display: 'inline-block', px: 2, boxShadow: '0 -4px 20px rgba(0,0,0,0.08)' }}>
          <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)} indicatorColor="primary">
            <Tab label={<span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Air fontSize="small" /> AQI</span>} />
            <Tab label={<span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><WbSunny fontSize="small" sx={{ color: '#F9A825' }} /> Weather</span>} />
          </Tabs>
        </Box>

        <Card sx={{ borderRadius: 4, borderTopLeftRadius: 0, boxShadow: '0 10px 40px rgba(0,0,0,0.15)', overflow: 'hidden' }}>
          <CardContent sx={{ p: 0 }}>
            {/* Header section */}
            <Box sx={{ p: 4, bgcolor: 'white' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>Real-time Air Quality Index (AQI)</Typography>
                  <Typography variant="subtitle1" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'underline' }}>
                    {locationName}, {locationRegion}, {locationCountry}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>Last Updated: {lastUpdated} (Local Time)</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton size="small" sx={{ border: '1px solid', borderColor: 'primary.main', color: 'primary.main', borderRadius: 1, px: 1.5 }}><MyLocation fontSize="small" sx={{ mr: 0.5 }}/> Locate me</IconButton>
                  <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }}><FavoriteBorder fontSize="small" /></IconButton>
                  <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }}><Share fontSize="small" /></IconButton>
                </Box>
              </Box>
            </Box>

            {/* Gradient Data Section */}
            <Box sx={{ background: status.bg, p: 4, position: 'relative' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                
                {/* Left Side: AQI Stats */}
                <Box sx={{ width: '40%' }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'error.main' }} /> Live AQI
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 3, mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5 }}>
                      <Typography sx={{ fontSize: '5rem', fontWeight: 800, color: status.color, lineHeight: 1 }}>{displayAqi}</Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>AQI (US)</Typography>
                    </Box>
                    <Box sx={{ pb: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>Air Quality is</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: status.color }}>{status.text}</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 4, mb: 4 }}>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>PM2.5</Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{Math.round(pm25)} µg/m³</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>PM10</Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{Math.round(pm10)} µg/m³</Typography>
                    </Box>
                  </Box>

                  {/* AQI Scale Bar */}
                  <Box sx={{ mt: 'auto' }}>
                    <Box sx={{ display: 'flex', height: 6, borderRadius: 3, overflow: 'hidden', mb: 1 }}>
                      <Box sx={{ flex: 1, bgcolor: '#00C853' }} />
                      <Box sx={{ flex: 1, bgcolor: '#F9A825' }} />
                      <Box sx={{ flex: 1, bgcolor: '#F97316' }} />
                      <Box sx={{ flex: 1, bgcolor: '#EF4444' }} />
                      <Box sx={{ flex: 1, bgcolor: '#8B5CF6' }} />
                      <Box sx={{ flex: 1, bgcolor: '#9F1239' }} />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#00C853' }}>Good<br/>0</Typography>
                      <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#F9A825' }}>Moderate<br/>50</Typography>
                      <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#F97316' }}>Poor<br/>100</Typography>
                      <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#EF4444' }}>Unhealthy<br/>150</Typography>
                      <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#8B5CF6' }}>Severe<br/>200</Typography>
                      <Typography sx={{ fontSize: '10px', fontWeight: 600, color: '#9F1239', textAlign: 'right' }}>Hazardous<br/>300+</Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Right Side: Weather Widget */}
                <Box sx={{ width: '40%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                  <Card sx={{ bgcolor: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)', borderRadius: 3, boxShadow: 'none', border: '1px solid rgba(255,255,255,0.5)', minWidth: 280 }}>
                    <CardContent sx={{ p: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Cloud sx={{ color: '#1E88E5', fontSize: 32 }} />
                          <Typography variant="h4" sx={{ fontWeight: 800 }}>{temp}°c</Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right', flex: 1, ml: 2 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>{condition}</Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, pt: 2, borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography sx={{ fontSize: '10px', color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}><WaterDrop fontSize="small" /> Humidity</Typography>
                          <Typography variant="caption" sx={{ fontWeight: 700 }}>{humidity} %</Typography>
                        </Box>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography sx={{ fontSize: '10px', color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}><Air fontSize="small" /> Wind Speed</Typography>
                          <Typography variant="caption" sx={{ fontWeight: 700 }}>{wind} km/h</Typography>
                        </Box>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography sx={{ fontSize: '10px', color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}><WbSunny fontSize="small" /> UV Index</Typography>
                          <Typography variant="caption" sx={{ fontWeight: 700 }}>{uv}</Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
                
              </Box>

              {/* Character Illustration Placeholder */}
              <Box sx={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 120, height: 160, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                <Box sx={{ width: 80, height: 120, bgcolor: 'rgba(0,0,0,0.1)', borderRadius: '40px 40px 0 0', position: 'relative' }}>
                  {/* Mock head */}
                  <Box sx={{ width: 50, height: 50, borderRadius: '50%', bgcolor: '#d97706', position: 'absolute', top: -20, left: 15 }} />
                  <Typography variant="caption" sx={{ position: 'absolute', bottom: 10, width: '100%', textAlign: 'center', fontWeight: 800 }}>USER</Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
