import { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Slider, Chip, Snackbar, Alert } from '@mui/material';
import { Warning, Traffic, CloudQueue, DirectionsCar } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export default function Alerts() {
  const [recentRoute, setRecentRoute] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const showToast = (message: string) => setToastMessage(message);

  const handleDismiss = () => {
    setRecentRoute(null);
    localStorage.removeItem('recentRoute');
    showToast("Route alert dismissed");
  };
  const tTitle = useTranslation("🔔 ALERT CENTER");
  const tActiveAlerts = useTranslation("🚨 ACTIVE ALERTS");
  const tRecentRouteAlert = useTranslation("RECENT ROUTE ALERT");
  const tHighPriority = useTranslation("HIGH PRIORITY");
  const tMediumPriority = useTranslation("MEDIUM PRIORITY");
  const tLowPriority = useTranslation("LOW PRIORITY");
  const tNotifPrefs = useTranslation("⚙️ NOTIFICATION PREFERENCES");
  const tAlertHistory = useTranslation("📋 ALERT HISTORY (Last 7 Days)");
  const tDismiss = useTranslation("Dismiss");
  const tViewRoute = useTranslation("View Route");
  const tStayHome = useTranslation("Stay Home");
  const tViewArea = useTranslation("View Area");
  const tAltRoute = useTranslation("Alt Route");
  const tForecast = useTranslation("Forecast");
  const tSavePrefs = useTranslation("Save Preferences");
  const tReset = useTranslation("Reset");
  const tLoadMore = useTranslation("Load More");
  const tDownloadPdf = useTranslation("Download PDF");
  const tType = useTranslation("Type");
  const tPush = useTranslation("Push");
  const tEmail = useTranslation("Email");
  const tSMS = useTranslation("SMS");
  const tAQIThreshold = useTranslation("AQI Threshold");
  const tRouteAlerts = useTranslation("Route Alerts");
  const tHealthTips = useTranslation("Health Tips");
  const tAQIThresholdAlert = useTranslation("AQI Threshold Alert: 100 (Moderate)");
  
  const tDateTime = useTranslation("Date & Time");
  const tSeverity = useTranslation("Severity");
  const tStatus = useTranslation("Status");
  const tAQIHigh = useTranslation("AQI High");
  const tHigh = useTranslation("High");
  const tMedium = useTranslation("Medium");
  const tLow = useTranslation("Low");
  const tAcknowledged = useTranslation("Acknowledged");
  const tRouteAlert = useTranslation("Route Alert");
  const tRead = useTranslation("Read");
  const tHealthTip = useTranslation("Health Tip");
  
  const tSevereAQIAlert = useTranslation("⚠️ Severe AQI Alert - Andheri Area");
  const tTrafficCongestion = useTranslation("🟡 Traffic Congestion - WEH");
  const tWeatherAlert = useTranslation("ℹ️ Weather Alert - Thunderstorm expected");
  
  const tManageNotif = useTranslation("Manage your notifications, route warnings, and health alerts");
  const tExpPM25 = useTranslation("Expected PM2.5 Exposure: ");
  const tHighPollution = useTranslation("High pollution detected on your planned route. Please wear a mask or consider rescheduling.");
  const tModPollution = useTranslation("Moderate pollution on route. Safe for most individuals.");
  const tGreenRouteText = useTranslation("Green Route");
  const tSelectedRouteText = useTranslation("Selected Route");
  const tExpWarning = useTranslation("Exposure Warning");
  
  const tCurrentAQIText = useTranslation("Current AQI:");
  const tPoorText = useTranslation("(Poor)");
  const tTimeDuration1 = useTranslation("Time: 2:30 PM | Duration: 4 hours");
  const tAffectedGroups = useTranslation("Affected: Sensitive groups, elderly, children");
  
  const tPM25Inc = useTranslation("PM2.5 levels increased by 40%");
  const tTimeRange1 = useTranslation("Time: 3:00 PM - 6:00 PM");
  
  const tMayAffectAQI = useTranslation("May affect AQI levels in next 2 hours");
  const tTime5PM = useTranslation("Time: 5:00 PM");
  const tModerateTag = useTranslation("Moderate");

  useEffect(() => {
    const data = localStorage.getItem('recentRoute');
    if (data) {
      setRecentRoute(JSON.parse(data));
    }
  }, []);

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.025em' }}>
        {tTitle}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
        {tManageNotif}
      </Typography>

      {/* Section A: Active Alerts */}
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tActiveAlerts} ({recentRoute ? '4' : '3'})</Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        
        {recentRoute && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%', bgcolor: recentRoute.baseAqi > 100 ? 'error.50' : 'warning.50', border: '1px solid', borderColor: recentRoute.baseAqi > 100 ? 'error.100' : 'warning.100' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: recentRoute.baseAqi > 100 ? 'error.100' : 'warning.100', color: recentRoute.baseAqi > 100 ? 'error.main' : 'warning.main', mr: 1.5, display: 'flex' }}>
                      <DirectionsCar fontSize="small" />
                    </Box>
                    <Typography variant="subtitle2" sx={{ color: recentRoute.baseAqi > 100 ? 'error.700' : 'warning.800', fontWeight: 800 }}>
                      {tRecentRouteAlert}
                    </Typography>
                  </Box>
                  <Chip label={`AQI: ${recentRoute.baseAqi}`} size="small" sx={{ bgcolor: recentRoute.baseAqi > 100 ? 'error.main' : 'warning.main', color: recentRoute.baseAqi > 100 ? 'white' : 'black', fontWeight: 700 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>🚗 {recentRoute.type === 'green' ? tGreenRouteText : tSelectedRouteText} {tExpWarning}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', mb: 1 }}>{tExpPM25}{Math.floor(recentRoute.baseAqi / 5)} μg/m³</Typography>
                <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary', lineHeight: 1.6 }}>{recentRoute.baseAqi > 100 ? tHighPollution : tModPollution}</Typography>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Button onClick={() => navigate('/routes')} size="small" variant="contained" color={recentRoute.baseAqi > 100 ? "error" : "warning"} sx={{ px: 3 }}>{tViewRoute}</Button>
                  <Button onClick={handleDismiss} size="small" variant="outlined" sx={{ px: 3, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }}>{tDismiss}</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        <Grid size={{ xs: 12, md: recentRoute ? 6 : 4 }}>
          <Card sx={{ height: '100%', bgcolor: 'error.50', border: '1px solid', borderColor: 'error.100' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'error.100', color: 'error.main', mr: 1.5, display: 'flex' }}>
                  <Warning fontSize="small" />
                </Box>
                <Typography variant="subtitle2" color="error.700" sx={{ fontWeight: 800 }}>{tHighPriority}</Typography>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>{tSevereAQIAlert}</Typography>
              <Box sx={{ mb: 2, color: 'text.secondary' }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>{tCurrentAQIText} <span style={{ color: '#d32f2f' }}>185 {tPoorText}</span></Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>{tTimeDuration1}</Typography>
                <Typography variant="body2">{tAffectedGroups}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                <Button onClick={() => navigate('/')} size="small" variant="contained" color="error" sx={{ px: 3 }}>{tStayHome}</Button>
                <Button onClick={() => navigate('/map')} size="small" variant="outlined" sx={{ px: 3, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }}>{tViewArea}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid size={{ xs: 12, md: recentRoute ? 6 : 4 }}>
          <Card sx={{ height: '100%', bgcolor: 'warning.50', border: '1px solid', borderColor: 'warning.200' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'warning.100', color: 'warning.800', mr: 1.5, display: 'flex' }}>
                  <Traffic fontSize="small" />
                </Box>
                <Typography variant="subtitle2" sx={{ color: 'warning.900', fontWeight: 800 }}>{tMediumPriority}</Typography>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>{tTrafficCongestion}</Typography>
              <Box sx={{ mb: 2, color: 'text.secondary' }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>{tPM25Inc}</Typography>
                <Typography variant="body2">{tTimeRange1}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                <Button onClick={() => navigate('/routes')} size="small" variant="contained" color="warning" sx={{ px: 3, color: 'warning.contrastText' }}>{tAltRoute}</Button>
                <Button onClick={() => navigate('/map')} size="small" variant="outlined" sx={{ px: 3, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }}>{tViewArea}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: recentRoute ? 6 : 4 }}>
          <Card sx={{ height: '100%', bgcolor: 'success.50', border: '1px solid', borderColor: 'success.100' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'success.100', color: 'success.main', mr: 1.5, display: 'flex' }}>
                  <CloudQueue fontSize="small" />
                </Box>
                <Typography variant="subtitle2" color="success.700" sx={{ fontWeight: 800 }}>{tLowPriority}</Typography>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>{tWeatherAlert}</Typography>
              <Box sx={{ mb: 2, color: 'text.secondary' }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>{tMayAffectAQI}</Typography>
                <Typography variant="body2">{tTime5PM}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                <Button onClick={() => navigate('/')} size="small" variant="contained" color="success" sx={{ px: 3 }}>{tForecast}</Button>
                <Button onClick={() => navigate('/map')} size="small" variant="outlined" sx={{ px: 3, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }}>{tViewArea}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Section B & C: Preferences & History */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tNotifPrefs}</Typography>
              <TableContainer sx={{ mb: 4, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                <Table>
                  <TableHead sx={{ bgcolor: 'background.default' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tType}</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, color: 'text.secondary' }}>{tPush}</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, color: 'text.secondary' }}>{tEmail}</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, color: 'text.secondary' }}>{tSMS}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600 }}>{tAQIThreshold}</TableCell>
                      <TableCell align="center"><Switch defaultChecked color="primary" /></TableCell>
                      <TableCell align="center"><Switch defaultChecked color="primary" /></TableCell>
                      <TableCell align="center"><Switch defaultChecked color="primary" /></TableCell>
                    </TableRow>
                    <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600 }}>{tRouteAlerts}</TableCell>
                      <TableCell align="center"><Switch defaultChecked color="primary" /></TableCell>
                      <TableCell align="center"><Switch color="primary" /></TableCell>
                      <TableCell align="center"><Switch color="primary" /></TableCell>
                    </TableRow>
                    <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600 }}>{tHealthTips}</TableCell>
                      <TableCell align="center"><Switch defaultChecked color="primary" /></TableCell>
                      <TableCell align="center"><Switch color="primary" /></TableCell>
                      <TableCell align="center"><Switch color="primary" /></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              
              <Box sx={{ p: 3, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                <Typography component="div" id="aqi-slider" sx={{ fontWeight: 700, mb: 2, display: 'flex', justifyContent: 'space-between' }}>
                  {tAQIThresholdAlert}
                  <Chip label={tModerateTag} size="small" color="warning" sx={{ fontWeight: 700 }} />
                </Typography>
                <Box sx={{ px: 2 }}>
                  <Slider defaultValue={100} min={0} max={500} step={10} aria-labelledby="aqi-slider" valueLabelDisplay="auto" />
                </Box>
                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                  <Button onClick={() => showToast("Preferences saved successfully")} variant="contained" color="primary" sx={{ flex: 1, py: 1.5, fontWeight: 700 }}>{tSavePrefs}</Button>
                  <Button onClick={() => showToast("Preferences reset to default")} variant="outlined" color="inherit" sx={{ px: 3, fontWeight: 700 }}>{tReset}</Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tAlertHistory}</Typography>
              <TableContainer sx={{ flexGrow: 1, borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3 }}>
                <Table>
                  <TableHead sx={{ bgcolor: 'background.default' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tDateTime}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tType}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tSeverity}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tStatus}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow hover>
                      <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>2026-07-29 10:30 AM</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{tAQIHigh}</TableCell>
                      <TableCell><Chip label={tHigh} size="small" color="error" sx={{ fontWeight: 700, borderRadius: 1.5 }} /></TableCell>
                      <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>{tAcknowledged}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>2026-07-28 6:00 PM</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{tRouteAlert}</TableCell>
                      <TableCell><Chip label={tMedium} size="small" color="warning" sx={{ fontWeight: 700, borderRadius: 1.5 }} /></TableCell>
                      <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>{tRead}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>2026-07-28 8:00 AM</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{tHealthTip}</TableCell>
                      <TableCell><Chip label={tLow} size="small" color="success" sx={{ fontWeight: 700, borderRadius: 1.5 }} /></TableCell>
                      <TableCell sx={{ color: 'text.secondary', fontWeight: 500 }}>{tRead}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Box sx={{ mt: 'auto', display: 'flex', gap: 2 }}>
                <Button onClick={() => showToast("No older alerts found")} variant="outlined" color="inherit" sx={{ flex: 1, py: 1.5, fontWeight: 700 }}>{tLoadMore}</Button>
                <Button onClick={() => showToast("Downloading Alert History PDF...")} variant="outlined" color="primary" sx={{ flex: 1, py: 1.5, fontWeight: 700 }}>{tDownloadPdf}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar 
        open={!!toastMessage} 
        autoHideDuration={3000} 
        onClose={() => setToastMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setToastMessage(null)} severity="success" sx={{ width: '100%', fontWeight: 600 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
