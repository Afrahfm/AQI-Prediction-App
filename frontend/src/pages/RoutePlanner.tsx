import { Box, Typography, TextField, Button, Grid, Paper, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Divider, CircularProgress, Snackbar, Alert } from '@mui/material';
import { DirectionsCar, DirectionsBus, DirectionsWalk, PedalBike } from '@mui/icons-material';
import { useState } from 'react';
import api from '../services/api';
import AlternativeRoutes from '../components/route/AlternativeRoutes';

import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export default function RoutePlannerPage() {
  const [loading, setLoading] = useState(false);
  const [routes, setRoutes] = useState<any>(null);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  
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

  const handleFindRoute = async () => {
    if (!from || !to) return;
    setLoading(true);
    try {
      const response = await api.post('/routes/alternatives', {
        source: { name: from, lat: 19.1136, lng: 72.8697 },
        destination: { name: to, lat: 19.0600, lng: 72.8596 },
        vehicle_type: vehicleType,
        health_profile: healthProfile
      });
      setRoutes(response.data);
      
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
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        {tTitle}
      </Typography>

      <Grid container spacing={3}>
        {/* Left Column: Input Form */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderTop: '4px solid #2e86c1' }}>
            <Typography variant="h6" color="primary" gutterBottom>
              {tTripDetails}
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            <TextField fullWidth label={tFrom} margin="normal" size="small" value={from} onChange={(e) => setFrom(e.target.value)} />
            <TextField fullWidth label={tTo} margin="normal" size="small" value={to} onChange={(e) => setTo(e.target.value)} />
            
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <TextField label={tTime} type="time" value={time} onChange={(e) => setTime(e.target.value)} size="small" fullWidth slotProps={{ inputLabel: { shrink: true } }} />
              <TextField label={tDate} type="date" value={date} onChange={(e) => setDate(e.target.value)} size="small" fullWidth slotProps={{ inputLabel: { shrink: true } }} />
            </Box>

            <FormControl component="fieldset" sx={{ mt: 3, width: '100%' }}>
              <FormLabel component="legend">{tVehicleType}</FormLabel>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                <Button variant={vehicleType === 'car' ? "contained" : "outlined"} onClick={() => setVehicleType('car')} color="primary" sx={{ minWidth: '45px' }}><DirectionsCar /></Button>
                <Button variant={vehicleType === 'bus' ? "contained" : "outlined"} onClick={() => setVehicleType('bus')} color="primary" sx={{ minWidth: '45px' }}><DirectionsBus /></Button>
                <Button variant={vehicleType === 'walk' ? "contained" : "outlined"} onClick={() => setVehicleType('walk')} color="primary" sx={{ minWidth: '45px' }}><DirectionsWalk /></Button>
                <Button variant={vehicleType === 'bike' ? "contained" : "outlined"} onClick={() => setVehicleType('bike')} color="primary" sx={{ minWidth: '45px' }}><PedalBike /></Button>
              </Box>
            </FormControl>

            <FormControl component="fieldset" sx={{ mt: 3 }}>
              <FormLabel component="legend">{tHealthProfile}</FormLabel>
              <RadioGroup row value={healthProfile} onChange={(e) => setHealthProfile(e.target.value)}>
                <FormControlLabel value="normal" control={<Radio size="small" />} label={tNormal} />
                <FormControlLabel value="sensitive" control={<Radio size="small" />} label={tSensitive} />
                <FormControlLabel value="child" control={<Radio size="small" />} label={tChild} />
                <FormControlLabel value="elderly" control={<Radio size="small" />} label={tElderly} />
              </RadioGroup>
            </FormControl>

            <Button variant="contained" color="secondary" fullWidth sx={{ mt: 4, py: 1.5, fontWeight: 'bold' }} onClick={handleFindRoute} disabled={loading}>
              {loading ? <CircularProgress size={24} /> : tFindRoute}
            </Button>
            <Button variant="outlined" color="primary" fullWidth sx={{ mt: 1, py: 1.5 }} onClick={() => navigate('/map')}>
              {tShowOnMap}
            </Button>
          </Paper>
        </Grid>

        {/* Right Column: Route Comparison & Chart */}
        <Grid item xs={12} md={8}>
          <AlternativeRoutes routes={routes} healthProfile={healthProfile} />
        </Grid>
      </Grid>
      
      <Snackbar open={alertOpen} autoHideDuration={6000} onClose={() => setAlertOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={() => setAlertOpen(false)} severity={alertMessage.includes('Warning') ? "error" : "success"} sx={{ width: '100%', fontWeight: 'bold' }} variant="filled">
          {alertMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
