import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress, TextField, InputAdornment } from '@mui/material';
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import AQIMap from '../components/map/AQIMap';
import { getAqiColor } from '../theme/theme';
import { Search } from '@mui/icons-material';

const CITIES: Record<string, {name: string, lat: number, lng: number}[]> = {
  mumbai: [
    { name: 'Andheri', lat: 19.1136, lng: 72.8697 },
    { name: 'Bandra', lat: 19.0596, lng: 72.8295 },
    { name: 'Dadar', lat: 19.0178, lng: 72.8478 },
    { name: 'Borivali', lat: 19.2307, lng: 72.8567 },
    { name: 'Navi Mumbai', lat: 19.0330, lng: 73.0297 },
  ],
  chennai: [
    { name: 'Adyar', lat: 13.0012, lng: 80.2565 },
    { name: 'T Nagar', lat: 13.0418, lng: 80.2341 },
    { name: 'Velachery', lat: 12.9815, lng: 80.2180 },
    { name: 'Guindy', lat: 13.0067, lng: 80.2206 },
    { name: 'Anna Nagar', lat: 13.0850, lng: 80.2101 },
  ],
  delhi: [
    { name: 'Connaught Place', lat: 28.6304, lng: 77.2177 },
    { name: 'India Gate', lat: 28.6129, lng: 77.2295 },
    { name: 'Lajpat Nagar', lat: 28.5677, lng: 77.2433 },
    { name: 'Rohini', lat: 28.7041, lng: 77.1025 },
    { name: 'Dwarka', lat: 28.5823, lng: 77.0500 },
  ],
  bangalore: [
    { name: 'Indiranagar', lat: 12.9784, lng: 77.6408 },
    { name: 'Koramangala', lat: 12.9279, lng: 77.6271 },
    { name: 'Whitefield', lat: 12.9698, lng: 77.7499 },
    { name: 'Jayanagar', lat: 12.9299, lng: 77.5824 },
    { name: 'Malleswaram', lat: 13.0031, lng: 77.5643 },
  ]
};

import { useTranslation } from '../hooks/useTranslation';

export default function MapPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const routesData = location.state?.routes;
  const vehicleType = location.state?.vehicleType || 'car';

  const [stations, setStations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCity, setActiveCity] = useState('mumbai');

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      
      const matchedCity = Object.keys(CITIES).find(city => 
        city.includes(query) || query.includes(city)
      );

      if (matchedCity) {
        setActiveCity(matchedCity);
      } else {
        // Fallback to Dashboard if not a major supported map city
        navigate(`/dashboard?location=${encodeURIComponent(searchQuery.trim())}`);
      }
      setSearchQuery('');
    }
  };

  const tTitle = useTranslation("🌍 AIR QUALITY MAP");
  const tSearch = useTranslation("Search");
  const tMonitoringStations = useTranslation("📋 MONITORING STATIONS");
  const tStation = useTranslation("Station");
  const tAQI = useTranslation("AQI");
  const tStatus = useTranslation("Status");
  const tTrend = useTranslation("Trend");

  useEffect(() => {
    const fetchStations = async () => {
      setLoading(true);
      try {
        const currentCityLocations = CITIES[activeCity] || CITIES['mumbai'];
        const promises = currentCityLocations.map(loc => 
          api.get(`/aqi/current?lat=${loc.lat}&lng=${loc.lng}`)
        );
        const results = await Promise.all(promises);
        
        const stationsData = results.map((res, index) => ({
          name: currentCityLocations[index].name,
          lat: currentCityLocations[index].lat,
          lng: currentCityLocations[index].lng,
          aqi: res.data.current.aqi,
          pm25: res.data.current.pm25.toFixed(1),
          pm10: res.data.current.pm10.toFixed(1),
          status: res.data.current.category,
          trend: `${res.data.current.trend === 'up' ? '↑' : '↓'} ${res.data.current.trendPercentage}%`
        }));
        
        setStations(stationsData);
      } catch (error) {
        console.error("Error fetching map data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStations();
  }, [activeCity]);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
          {tTitle}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField 
            size="small" 
            placeholder={tSearch} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            sx={{ mr: 1, bgcolor: 'background.paper', borderRadius: 1, width: 250 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" />
                  </InputAdornment>
                ),
              }
            }}
          />
        </Box>
      </Box>

      {/* Map Container */}
      <Paper sx={{ p: 0, height: 500, mb: 4, position: 'relative', overflow: 'hidden' }}>
        <AQIMap stations={stations} routes={routesData} vehicleType={vehicleType} />
      </Paper>

      {/* Data Table */}
      <Typography variant="h6" color="primary" gutterBottom>
        {tMonitoringStations}
      </Typography>
      <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #dce1e8' }}>
        <Table size="small">
          <TableHead sx={{ bgcolor: '#f4f6f9' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>{tStation}</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>{tAQI}</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>PM2.5</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>{tStatus}</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>{tTrend}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center"><CircularProgress size={24} /></TableCell></TableRow>
            ) : stations.map((row) => (
              <TableRow key={row.name} hover>
                <TableCell>{row.name}</TableCell>
                <TableCell>
                  <Chip 
                    label={row.aqi} 
                    size="small" 
                    sx={{ bgcolor: getAqiColor(row.aqi), color: row.aqi > 100 ? '#000' : '#fff', fontWeight: 'bold' }} 
                  />
                </TableCell>
                <TableCell>{row.pm25}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell sx={{ color: row.trend.includes('↑') ? 'error.main' : 'success.main' }}>
                  {row.trend}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
