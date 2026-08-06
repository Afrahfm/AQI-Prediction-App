import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Chip, Button, Divider } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AlternativeRoutes({ routes, healthProfile = 'normal' }: { routes?: any, healthProfile?: string }) {
  const [selectedRouteId, setSelectedRouteId] = useState<string>('green');

  useEffect(() => {
    if (routes && routes.routes) {
      const routeData = routes.routes.find((r: any, idx: number) => (r.id || idx.toString()) === selectedRouteId) || routes.routes[0];
      if (routeData) {
        localStorage.setItem('recentRoute', JSON.stringify({
          ...routeData,
          healthProfile: healthProfile,
          baseAqi: routeData.aqi_exposure || 50
        }));
      }
    }
  }, [routes, selectedRouteId, healthProfile]);

  if (!routes) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 400 }}>
        <Typography variant="body1" color="textSecondary" sx={{ py: 4, textAlign: 'center' }}>
          Enter your trip details and click 'Find Route' to see alternatives.
        </Typography>
      </Box>
    );
  }

  const selectedRouteData = routes.routes.find((r: any, idx: number) => (r.id || idx.toString()) === selectedRouteId) || routes.routes[0];
  const baseAqi = selectedRouteData.aqi_exposure || 50;

  const routeProfileData = routes?.route_profile || [
    { distance: 0, aqi: Math.max(0, baseAqi - 15) },
    { distance: 1, aqi: Math.max(0, baseAqi - 10) },
    { distance: 2, aqi: baseAqi },
    { distance: 3, aqi: baseAqi + 15 },
    { distance: 4, aqi: baseAqi + 25 },
    { distance: 5, aqi: baseAqi },
    { distance: 6, aqi: Math.max(0, baseAqi - 5) },
    { distance: 7, aqi: Math.max(0, baseAqi - 10) },
    { distance: 8, aqi: baseAqi },
  ];

  const isHighRisk = healthProfile !== 'normal' || baseAqi > 100;
  const chartTitle = selectedRouteData.type === 'green' ? 'Recommended' : selectedRouteData.type === 'shortest' ? 'Fastest' : 'Scenic';



  return (
    <Box>
      <Typography variant="h6" color="primary" gutterBottom sx={{ mt: { xs: 2, md: 0 } }}>
        🛣️ ROUTE RECOMMENDATION
      </Typography>
      


      <Typography variant="subtitle1" color="text.secondary" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
        SELECT A ROUTE ({routes?.routes?.length || 0} Alternatives)
      </Typography>
      
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {routes.routes.map((route: any, index: number) => {
          const isSelected = selectedRouteId === (route.id || index.toString());
          const isGreen = route.type === 'green';
          return (
            <Grid size={{ xs: 12, sm: 6 }} key={route.id || index}>
              <Card 
                sx={{
                  border: isSelected ? (isGreen ? '2px solid #27ae60' : '2px solid #2e86c1') : '1px solid #ddd',
                  bgcolor: isSelected ? (isGreen ? 'rgba(39, 174, 96, 0.08)' : 'rgba(46, 134, 193, 0.08)') : '#fff',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }
                }}
                onClick={() => setSelectedRouteId(route.id || index.toString())}
              >
                <CardContent>
                  <Typography variant="subtitle2" sx={{ color: isGreen ? '#27ae60' : 'primary.main', fontWeight: 'bold', mb: 1 }}>
                    {isGreen ? '⭐ RECOMMENDED: Green Route' : route.type === 'shortest' ? 'Fastest Route' : 'Scenic Route'}
                  </Typography>
                  <Typography variant="body2">Distance: {route.distance} km | Time: {route.duration} min</Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>Exposure: <b>{route.health_risk ? route.health_risk.toUpperCase() : 'UNKNOWN'}</b></Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip label={`AQI: ${route.aqi_exposure}`} size="small" sx={{ bgcolor: route.aqi_exposure < 50 ? '#27ae60' : route.aqi_exposure < 100 ? '#ffff00' : '#ff7e00', fontWeight: 'bold' }} />
                    <Button 
                      size="small" 
                      variant={isSelected ? "contained" : "outlined"} 
                      color={isGreen ? 'success' : 'primary'}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRouteId(route.id || index.toString());
                      }}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" color="primary" gutterBottom>
          📊 ROUTE EXPOSURE PROFILE ({chartTitle} Route)
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <AreaChart data={routeProfileData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isHighRisk ? "#e74c3c" : "#2e86c1"} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={isHighRisk ? "#e74c3c" : "#2e86c1"} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="distance" stroke="#7f8c8d" tick={{ fontSize: 12 }} label={{ value: 'Distance (km)', position: 'insideBottomRight', offset: -5 }} />
              <YAxis stroke="#7f8c8d" tick={{ fontSize: 12 }} domain={[0, 150]} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <Tooltip />
              <Area type="monotone" dataKey="aqi" stroke={isHighRisk ? "#c0392b" : "#1a5276"} fillOpacity={1} fill="url(#colorAqi)" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Paper sx={{ p: 2, bgcolor: isHighRisk ? '#fdecea' : '#fff3e0', borderLeft: isHighRisk ? '4px solid #e74c3c' : '4px solid #ff7e00' }}>
            <Typography variant="subtitle1" sx={{ color: isHighRisk ? '#c0392b' : '#e65100', fontWeight: 'bold' }}>
              ⚕️ {isHighRisk ? 'HIGH RISK FOR YOU' : 'MODERATE RISK'} (AQI: {baseAqi})
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>• Expected exposure: {Math.floor(baseAqi / 5)} μg/m³ PM2.5</Typography>
            <Typography variant="body2">• Profile: {healthProfile.toUpperCase()}</Typography>
            <Typography variant="body2">{isHighRisk ? '• Warning: High pollution on route. Consider N95 mask or reschedule.' : '• Safe for most individuals'}</Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Paper sx={{ p: 2, borderLeft: selectedRouteData.duration > 25 ? '4px solid #e74c3c' : '4px solid #f1c40f' }}>
            <Typography variant="subtitle1" sx={{ color: selectedRouteData.duration > 25 ? '#c0392b' : '#f39c12', fontWeight: 'bold' }}>
              🚦 LIVE TRAFFIC & POLLUTION
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>• Traffic: {selectedRouteData.duration > 25 ? 'Heavy' : 'Moderate'} congestion ahead</Typography>
            <Typography variant="body2">• PM2.5: ↑ {Math.floor(baseAqi / 10)}% due to traffic jam</Typography>
            <Typography variant="body2" color="error">• High pollution zone: {selectedRouteData.duration > 25 ? 'Major intersection' : 'Local junction'}</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
