import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, Card, CardContent, Divider, Switch, FormControlLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Slider, Chip } from '@mui/material';
import { Warning, Traffic, CloudQueue, DirectionsCar } from '@mui/icons-material';

import { useTranslation } from '../hooks/useTranslation';

export default function Alerts() {
  const [recentRoute, setRecentRoute] = useState<any>(null);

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

  useEffect(() => {
    const data = localStorage.getItem('recentRoute');
    if (data) {
      setRecentRoute(JSON.parse(data));
    }
  }, []);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        {tTitle}
      </Typography>

      {/* Section A: Active Alerts */}
      <Typography variant="h6" color="primary" gutterBottom>{tActiveAlerts} ({recentRoute ? '4' : '3'})</Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        
        {recentRoute && (
          <Grid item xs={12} md={6}>
            <Card sx={{ borderLeft: recentRoute.baseAqi > 100 ? '4px solid #e74c3c' : '4px solid #f39c12', bgcolor: recentRoute.baseAqi > 100 ? '#fdf2f1' : '#fffde7' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <DirectionsCar sx={{ color: recentRoute.baseAqi > 100 ? '#e74c3c' : '#f39c12', mr: 1 }} />
                    <Typography variant="subtitle1" sx={{ color: recentRoute.baseAqi > 100 ? '#e74c3c' : '#f39c12', fontWeight: 'bold' }}>
                      {tRecentRouteAlert}
                    </Typography>
                  </Box>
                  <Chip label={`AQI: ${recentRoute.baseAqi}`} size="small" color={recentRoute.baseAqi > 100 ? 'error' : 'warning'} />
                </Box>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>🚗 {recentRoute.type === 'green' ? 'Green Route' : 'Selected Route'} Exposure Warning</Typography>
                <Typography variant="body2">Expected PM2.5 Exposure: {Math.floor(recentRoute.baseAqi / 5)} μg/m³</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>{recentRoute.baseAqi > 100 ? 'High pollution detected on your planned route. Please wear a mask or consider rescheduling.' : 'Moderate pollution on route. Safe for most individuals.'}</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Button size="small" variant="contained" color={recentRoute.baseAqi > 100 ? "error" : "warning"}>{tViewRoute}</Button>
                  <Button size="small" variant="outlined">{tDismiss}</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        <Grid item xs={12} md={recentRoute ? 6 : 4}>
          <Card sx={{ borderLeft: '4px solid #e74c3c', bgcolor: '#fdf2f1', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Warning color="error" sx={{ mr: 1 }} />
                <Typography variant="subtitle1" color="error" sx={{ fontWeight: 'bold' }}>{tHighPriority}</Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>{tSevereAQIAlert}</Typography>
              <Typography variant="body2">Current AQI: 185 (Poor)</Typography>
              <Typography variant="body2">Time: 2:30 PM | Duration: 4 hours</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>Affected: Sensitive groups, elderly, children</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button size="small" variant="contained" color="error">{tStayHome}</Button>
                <Button size="small" variant="outlined">{tViewArea}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={recentRoute ? 6 : 4}>
          <Card sx={{ borderLeft: '4px solid #f1c40f', bgcolor: '#fffde7', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Traffic color="warning" sx={{ mr: 1 }} />
                <Typography variant="subtitle1" sx={{ color: '#f39c12', fontWeight: 'bold' }}>{tMediumPriority}</Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>{tTrafficCongestion}</Typography>
              <Typography variant="body2">PM2.5 levels increased by 40% due to traffic jam</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>Time: 3:00 PM - 6:00 PM</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button size="small" variant="contained" color="warning" sx={{ color: '#000' }}>{tAltRoute}</Button>
                <Button size="small" variant="outlined">{tViewArea}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={recentRoute ? 6 : 4}>
          <Card sx={{ borderLeft: '4px solid #27ae60', bgcolor: '#e8f5e9', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <CloudQueue color="success" sx={{ mr: 1 }} />
                <Typography variant="subtitle1" color="success" sx={{ fontWeight: 'bold' }}>{tLowPriority}</Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>{tWeatherAlert}</Typography>
              <Typography variant="body2">May affect AQI levels in next 2 hours</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>Time: 5:00 PM</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button size="small" variant="contained" color="success">{tForecast}</Button>
                <Button size="small" variant="outlined">{tViewArea}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Section B: Preferences */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" color="primary" gutterBottom>{tNotifPrefs}</Typography>
            <Divider sx={{ mb: 2 }} />
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>{tType}</TableCell>
                    <TableCell align="center">{tPush}</TableCell>
                    <TableCell align="center">{tEmail}</TableCell>
                    <TableCell align="center">{tSMS}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>{tAQIThreshold}</TableCell>
                    <TableCell align="center"><Switch defaultChecked size="small" /></TableCell>
                    <TableCell align="center"><Switch defaultChecked size="small" /></TableCell>
                    <TableCell align="center"><Switch defaultChecked size="small" /></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>{tRouteAlerts}</TableCell>
                    <TableCell align="center"><Switch defaultChecked size="small" /></TableCell>
                    <TableCell align="center"><Switch size="small" /></TableCell>
                    <TableCell align="center"><Switch size="small" /></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>{tHealthTips}</TableCell>
                    <TableCell align="center"><Switch defaultChecked size="small" /></TableCell>
                    <TableCell align="center"><Switch size="small" /></TableCell>
                    <TableCell align="center"><Switch size="small" /></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            
            <Box sx={{ mt: 3 }}>
              <Typography id="aqi-slider" gutterBottom>
                {tAQIThresholdAlert}
              </Typography>
              <Slider defaultValue={100} min={0} max={500} step={10} aria-labelledby="aqi-slider" valueLabelDisplay="auto" />
            </Box>
            <Box sx={{ mt: 2 }}>
              <Button variant="contained" color="primary" sx={{ mr: 2 }}>{tSavePrefs}</Button>
              <Button variant="outlined">{tReset}</Button>
            </Box>
          </Paper>
        </Grid>

        {/* Section C: History */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" color="primary" gutterBottom>{tAlertHistory}</Typography>
            <Divider sx={{ mb: 2 }} />
            <TableContainer sx={{ flexGrow: 1 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>{tDateTime}</TableCell>
                    <TableCell>{tType}</TableCell>
                    <TableCell>{tSeverity}</TableCell>
                    <TableCell>{tStatus}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow hover>
                    <TableCell>2026-07-29 10:30 AM</TableCell>
                    <TableCell>{tAQIHigh}</TableCell>
                    <TableCell sx={{ color: 'error.main', fontWeight: 'bold' }}>{tHigh}</TableCell>
                    <TableCell>{tAcknowledged}</TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>2026-07-28 6:00 PM</TableCell>
                    <TableCell>{tRouteAlert}</TableCell>
                    <TableCell sx={{ color: 'warning.main', fontWeight: 'bold' }}>{tMedium}</TableCell>
                    <TableCell>{tRead}</TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>2026-07-28 8:00 AM</TableCell>
                    <TableCell>{tHealthTip}</TableCell>
                    <TableCell sx={{ color: 'success.main', fontWeight: 'bold' }}>{tLow}</TableCell>
                    <TableCell>{tRead}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Button size="small" sx={{ mr: 1 }}>{tLoadMore}</Button>
              <Button size="small" variant="outlined">{tDownloadPdf}</Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
