import { Box, Typography, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress } from '@mui/material';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import AQIMap from '../components/map/AQIMap';
import { getAqiColor } from '../theme/theme';
import { Download, Search, MyLocation } from '@mui/icons-material';

const stationLocations = [
  { name: 'Andheri', lat: 19.1136, lng: 72.8697 },
  { name: 'Bandra', lat: 19.0596, lng: 72.8295 },
  { name: 'Dadar', lat: 19.0178, lng: 72.8478 },
  { name: 'Borivali', lat: 19.2307, lng: 72.8567 },
  { name: 'Navi Mumbai', lat: 19.0330, lng: 73.0297 },
];

import { useTranslation } from '../hooks/useTranslation';

export default function MapPage() {
  const location = useLocation();
  const routesData = location.state?.routes;
  const vehicleType = location.state?.vehicleType || 'car';

  const [stations, setStations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const tTitle = useTranslation("🌍 AIR QUALITY MAP");
  const tMyLocation = useTranslation("My Location");
  const tSearch = useTranslation("Search");
  const tDownload = useTranslation("Download");
  const tMonitoringStations = useTranslation("📋 MONITORING STATIONS");
  const tStation = useTranslation("Station");
  const tAQI = useTranslation("AQI");
  const tStatus = useTranslation("Status");
  const tTrend = useTranslation("Trend");

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const promises = stationLocations.map(loc => 
          api.get(`/aqi/current?lat=${loc.lat}&lng=${loc.lng}`)
        );
        const results = await Promise.all(promises);
        
        const stationsData = results.map((res, index) => ({
          name: stationLocations[index].name,
          lat: stationLocations[index].lat,
          lng: stationLocations[index].lng,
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
  }, []);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
          {tTitle}
        </Typography>
        <Box>
          <Button startIcon={<MyLocation />} sx={{ mr: 1 }}>{tMyLocation}</Button>
          <Button startIcon={<Search />} sx={{ mr: 1 }}>{tSearch}</Button>
          <Button variant="outlined" startIcon={<Download />}>{tDownload}</Button>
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
