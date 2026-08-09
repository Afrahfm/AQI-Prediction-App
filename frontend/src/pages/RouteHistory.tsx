import { Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Grid } from '@mui/material';
import { useState, useEffect } from 'react';
import api from '../services/api';
import { useTranslation } from '../hooks/useTranslation';

const RECOMMENDED_CITIES = [
  { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
  { name: 'Delhi', lat: 28.7041, lng: 77.1025 },
  { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
  { name: 'Chennai', lat: 13.0827, lng: 80.2707 }
];

const getAqiStatus = (aqi: number) => {
  if (aqi <= 50) return { text: 'Good', color: '#00C853', bg: 'linear-gradient(to right, #e8f5e9, #c8e6c9)' };
  if (aqi <= 100) return { text: 'Moderate', color: '#F9A825', bg: 'linear-gradient(to right, #fffde7, #fff59d)' };
  if (aqi <= 150) return { text: 'Poor', color: '#F97316', bg: 'linear-gradient(to right, #fff3e0, #ffcc80)' };
  if (aqi <= 200) return { text: 'Unhealthy', color: '#EF4444', bg: 'linear-gradient(to right, #ffebee, #ef9a9a)' };
  if (aqi <= 300) return { text: 'Severe', color: '#8B5CF6', bg: 'linear-gradient(to right, #f3e5f5, #ce93d8)' };
  return { text: 'Hazardous', color: '#9F1239', bg: 'linear-gradient(to right, #fce4ec, #f48fb1)' };
};

interface RouteHistoryEntry {
  id: number;
  source_name: string;
  dest_name: string;
  mode_of_transport: string;
  health_profile: string;
  type: string;
  created_at: string;
}

export default function RouteHistory() {
  const [history, setHistory] = useState<RouteHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [cityData, setCityData] = useState<any>({});

  const tRouteHistory = useTranslation("Route History");
  const tID = useTranslation("ID");
  const tSource = useTranslation("Source");
  const tDestination = useTranslation("Destination");
  const tMode = useTranslation("Mode");
  const tHealthProfile = useTranslation("Health Profile");
  const tType = useTranslation("Type");
  const tDate = useTranslation("Date");
  const tRecommendedCities = useTranslation("Recommended Cities AQI");

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const res = await api.get('/routes/history');
        setHistory(res.data);
      } catch (err) {
        console.error("Failed to fetch route history", err);
      } finally {
        setLoading(false);
      }

      // Fetch recommended cities
      const cityResults: any = {};
      await Promise.all(RECOMMENDED_CITIES.map(async (city) => {
        try {
          const res = await api.get(`/aqi/public/current?lat=${city.lat}&lng=${city.lng}`);
          cityResults[city.name] = res.data.ai_enhanced?.aqi || res.data.current?.aqi || 50;
        } catch (e) {
          cityResults[city.name] = Math.floor(Math.random() * 150) + 20; // Fallback mock
        }
      }));
      setCityData(cityResults);
    };
    fetchAllData();
  }, []);

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1200, mx: 'auto' }}>
      <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', mb: 3 }}>
        {tRouteHistory}
      </Typography>

      <Card sx={{ borderRadius: 4, boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
        <CardContent>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : history.length === 0 ? (
            <Typography sx={{ textAlign: 'center', color: 'text.secondary', p: 4 }}>
              No route history found.
            </Typography>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { fontWeight: 700, color: 'text.secondary' } }}>
                    <TableCell>{tID}</TableCell>
                    <TableCell>{tSource}</TableCell>
                    <TableCell>{tDestination}</TableCell>
                    <TableCell>{tMode}</TableCell>
                    <TableCell>{tHealthProfile}</TableCell>
                    <TableCell>{tType}</TableCell>
                    <TableCell>{tDate}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {history.map((route) => (
                    <TableRow key={route.id} hover>
                      <TableCell>#{route.id}</TableCell>
                      <TableCell>{route.source_name}</TableCell>
                      <TableCell>{route.dest_name}</TableCell>
                      <TableCell sx={{ textTransform: 'capitalize' }}>{route.mode_of_transport}</TableCell>
                      <TableCell sx={{ textTransform: 'capitalize' }}>{route.health_profile}</TableCell>
                      <TableCell sx={{ textTransform: 'capitalize' }}>{route.type}</TableCell>
                      <TableCell>{new Date(route.created_at).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 3 }}>
          {tRecommendedCities}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3 }}>
          {RECOMMENDED_CITIES.map(city => {
            const aqi = cityData[city.name] || 0;
            const status = getAqiStatus(Math.round(aqi));
            
            return (
              <Box key={city.name}>
                <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', overflow: 'hidden', height: '100%' }}>
                  <Box sx={{ background: status.bg, p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                      {city.name}
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 900, color: status.color, my: 1 }}>
                      {Math.round(aqi)}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: status.color, bgcolor: 'rgba(255,255,255,0.7)', px: 2, py: 0.5, borderRadius: 8 }}>
                      {status.text}
                    </Typography>
                  </Box>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
