import { Box, Typography, TextField, Button, Grid, RadioGroup, FormControlLabel, Radio, CircularProgress, Snackbar, Alert, Card, CardContent } from '@mui/material';
import { DirectionsCar, DirectionsBus, DirectionsWalk, PedalBike } from '@mui/icons-material';
import { useState, useEffect } from 'react';
import api from '../services/api';
import AlternativeRoutes from '../components/route/AlternativeRoutes';

import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export default function RoutePlannerPage() {
  const [loading, setLoading] = useState(false);
  const [routes, setRoutes] = useState<any>(null);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  
  const [from, setFrom] = useState("Andheri East, Mumbai");
  const [to, setTo] = useState("Bandra Kurla Complex");
  const [time, setTime] = useState("10:30");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [vehicleType, setVehicleType] = useState("car");
  const [healthProfile, setHealthProfile] = useState("normal");
  const navigate = useNavigate();

  const tTitle = useTranslation("🚗 SMART ROUTE PLANNER - AQI Exposure Analysis");
  const tTripDetails = useTranslation("📍 TRIP DETAILS");
  const tFrom = useTranslation("From");
  const tTo = useTranslation("To");
  const tTime = useTranslation("Time");
  const tDate = useTranslation("Date");
  const tVehicleType = useTranslation("Vehicle Type");
  const tHealthProfile = useTranslation("Health Profile");
  const tNormal = useTranslation("Normal");
  const tSensitive = useTranslation("Sensitive");
  const tChild = useTranslation("Child");
  const tElderly = useTranslation("Elderly");
  const tFindRoute = useTranslation("🔍 FIND ROUTE");
  const tShowOnMap = useTranslation("🗺️ SHOW ON MAP");
  const tPlanCommute = useTranslation("Plan your commute minimizing exposure to pollutants");

  const geocodeLocation = async (location: string) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`);
      const data = await response.json();
      if (data && data.length > 0) {
        return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
      }
    } catch (e) {
      console.error("Geocoding failed for", location);
    }
    return null;
  };

  const handleFindRoute = async () => {
    if (!from || !to) return;
    setLoading(true);
    try {
      setAlertMessage("Locating addresses and calculating AQI exposure...");
      setAlertOpen(true);
      
      let srcCoords = await geocodeLocation(from);
      let dstCoords = await geocodeLocation(to);
      
      // Fallback to defaults if geocoding fails
      if (!srcCoords) srcCoords = { lat: 19.1136, lng: 72.8697 };
      if (!dstCoords) dstCoords = { lat: 19.0600, lng: 72.8596 };

      const response = await api.post('/routes/alternatives', {
        source: { name: from, lat: srcCoords.lat, lng: srcCoords.lng },
        destination: { name: to, lat: dstCoords.lat, lng: dstCoords.lng },
        vehicle_type: vehicleType,
        health_profile: healthProfile
      });
      setRoutes({ ...response.data, srcCoords, dstCoords }); // Pass coords for map
      
      const bestRoute = response.data.routes[0];
      if (bestRoute && (bestRoute.aqi_exposure > 100 || healthProfile !== 'normal')) {
        setAlertMessage(`Warning: Expected PM2.5 exposure is high (${bestRoute.aqi_exposure} AQI). Take precautions.`);
        setAlertOpen(true);
      } else {
        setAlertMessage(`Route found safely with moderate AQI (${bestRoute.aqi_exposure}).`);
        setAlertOpen(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  };

  // Auto-refetch when vehicleType changes, if the user has already performed a search.
  useEffect(() => {
    if (hasSearched) {
      handleFindRoute();
    }
  }, [vehicleType]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.025em' }}>
        {tTitle}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
        {tPlanCommute}
      </Typography>

      <Grid container spacing={4}>
        {/* Left Column: Input Form */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ borderTop: '4px solid', borderColor: 'primary.main', mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'text.primary' }}>
                {tTripDetails}
              </Typography>
              
              <TextField 
                fullWidth label={tFrom} margin="normal" size="small" 
                value={from} onChange={(e) => setFrom(e.target.value)} 
                sx={{ mb: 2 }}
              />
              <TextField 
                fullWidth label={tTo} margin="normal" size="small" 
                value={to} onChange={(e) => setTo(e.target.value)} 
                sx={{ mb: 3 }}
              />
              
              <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField label={tTime} type="time" value={time} onChange={(e) => setTime(e.target.value)} size="small" fullWidth slotProps={{ inputLabel: { shrink: true } }} />
                <TextField label={tDate} type="date" value={date} onChange={(e) => setDate(e.target.value)} size="small" fullWidth slotProps={{ inputLabel: { shrink: true } }} />
              </Box>

              <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.secondary', mb: 1.5 }}>
                  {tVehicleType}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button 
                    variant={vehicleType === 'car' ? "contained" : "outlined"} 
                    onClick={() => setVehicleType('car')} 
                    sx={{ flex: 1, minWidth: 0, px: 1, py: 1.5, ...(vehicleType !== 'car' && { bgcolor: 'white', '&:hover': { bgcolor: 'background.default' } }) }}
                  ><DirectionsCar fontSize="small" /></Button>
                  <Button 
                    variant={vehicleType === 'bus' ? "contained" : "outlined"} 
                    onClick={() => setVehicleType('bus')} 
                    sx={{ flex: 1, minWidth: 0, px: 1, py: 1.5, ...(vehicleType !== 'bus' && { bgcolor: 'white', '&:hover': { bgcolor: 'background.default' } }) }}
                  ><DirectionsBus fontSize="small" /></Button>
                  <Button 
                    variant={vehicleType === 'walk' ? "contained" : "outlined"} 
                    onClick={() => setVehicleType('walk')} 
                    sx={{ flex: 1, minWidth: 0, px: 1, py: 1.5, ...(vehicleType !== 'walk' && { bgcolor: 'white', '&:hover': { bgcolor: 'background.default' } }) }}
                  ><DirectionsWalk fontSize="small" /></Button>
                  <Button 
                    variant={vehicleType === 'bike' ? "contained" : "outlined"} 
                    onClick={() => setVehicleType('bike')} 
                    sx={{ flex: 1, minWidth: 0, px: 1, py: 1.5, ...(vehicleType !== 'bike' && { bgcolor: 'white', '&:hover': { bgcolor: 'background.default' } }) }}
                  ><PedalBike fontSize="small" /></Button>
                </Box>
              </Box>

              <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.secondary', mb: 1.5 }}>
                  {tHealthProfile}
                </Typography>
                <RadioGroup row value={healthProfile} onChange={(e) => setHealthProfile(e.target.value)}>
                  <FormControlLabel value="normal" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tNormal}</Typography>} sx={{ mb: 1 }} />
                  <FormControlLabel value="sensitive" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tSensitive}</Typography>} sx={{ mb: 1 }} />
                  <FormControlLabel value="child" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tChild}</Typography>} />
                  <FormControlLabel value="elderly" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tElderly}</Typography>} />
                </RadioGroup>
              </Box>

              <Button variant="contained" color="primary" fullWidth sx={{ py: 1.5, fontWeight: 700, mb: 2 }} onClick={handleFindRoute} disabled={loading}>
                {loading ? <CircularProgress size={24} color="inherit" /> : tFindRoute}
              </Button>
              <Button variant="outlined" color="inherit" fullWidth sx={{ py: 1.5, fontWeight: 700 }} onClick={() => navigate('/map', { state: { routes, vehicleType, healthProfile } })}>
                {tShowOnMap}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column: Route Comparison & Chart */}
        <Grid size={{ xs: 12, md: 8 }}>
          <AlternativeRoutes routes={routes} healthProfile={healthProfile} />
        </Grid>
      </Grid>
      
      <Snackbar open={alertOpen} autoHideDuration={6000} onClose={() => setAlertOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={() => setAlertOpen(false)} severity={alertMessage.includes('Warning') ? "error" : "success"} sx={{ width: '100%', fontWeight: 700, borderRadius: 2, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }} variant="filled">
          {alertMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
