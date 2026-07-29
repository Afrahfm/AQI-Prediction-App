import { Box, Typography, Grid, Paper, Card, CardContent, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, List, ListItem, ListItemIcon, ListItemText, CircularProgress } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DirectionsRun, Favorite, HealthAndSafety, MedicalServices } from '@mui/icons-material';
import { useState, useEffect } from 'react';
import api from '../services/api';

const COLORS = ['#e67e22', '#2e86c1', '#f1c40f', '#27ae60', '#8e44ad'];

import { useTranslation } from '../hooks/useTranslation';

export default function HealthDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const tHealthImpact = useTranslation("HEALTH IMPACT DASHBOARD");
  const tTodaysExposure = useTranslation("Today's Exposure");
  const tWeeksExposure = useTranslation("Week's Exposure (Avg)");
  const tPersonalExposure = useTranslation("PERSONAL EXPOSURE TREND (7 Days)");
  const tPollutantBreakdown = useTranslation("POLLUTANT BREAKDOWN");
  const tRiskMatrix = useTranslation("HEALTH RISK MATRIX");
  const tRiskLevel = useTranslation("Risk Level");
  const tSensitive = useTranslation("Sensitive");
  const tChildren = useTranslation("Children");
  const tElderly = useTranslation("Elderly");
  const tSports = useTranslation("Sports");
  const tGood = useTranslation("Good");
  const tModerate = useTranslation("Moderate");
  const tPoor = useTranslation("Poor");
  const tSevere = useTranslation("Severe");
  const tSafe = useTranslation("Safe");
  const tCaution = useTranslation("Caution");
  const tAvoid = useTranslation("Avoid");
  const tStayIndoors = useTranslation("Stay Indoors");
  const tDailyRecs = useTranslation("DAILY RECOMMENDATIONS");
  const tWalkJog = useTranslation("Walk/Jog allowed");
  const tLimitSports = useTranslation("Limit outdoor sports");
  const tAvoidOutdoor = useTranslation("Avoid outdoor activities. Stay indoors.");
  const tShortWalks = useTranslation("Short walks only");
  const tTipsAlerts = useTranslation("HEALTH TIPS & ALERTS");
  const tTip1 = useTranslation("Carry N95 mask when stepping out today.");
  const tTip2 = useTranslation("Avoid exercising during peak traffic hours.");
  const tTip3 = useTranslation("Keep asthma inhaler handy due to moderate AQI.");
  const tTip4 = useTranslation("Use air purifier if indoors between 12 PM - 4 PM.");
  const tAlertsToday = useTranslation("3 alerts today");
  const tBelowAvg = useTranslation("Below average (↓ 12%) | 2 high-risk days");
  const tAboveAvg = useTranslation("PM2.5 is currently 12% above your historical average.");
  const tCategory = useTranslation(data?.current?.category || 'Unknown');

  useEffect(() => {
    const fetchAQI = async () => {
      try {
        const response = await api.get('/aqi/current?lat=19.0760&lng=72.8777');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching AQI:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAQI();
  }, []);

  if (loading) return <CircularProgress />;

  const pollutantBreakdown = data?.current ? [
    { name: 'PM2.5', value: data.current.pm25 || 0 },
    { name: 'PM10', value: data.current.pm10 || 0 },
    { name: 'NO2', value: data.current.no2 || 0 },
    { name: 'O3', value: data.current.o3 || 0 },
    { name: 'CO', value: data.current.co || 0 },
  ] : [];

  const weeklyExposure = data?.forecast?.slice(0, 7).map((d: any) => ({
    day: new Date(d.time).toLocaleDateString('en-US', { weekday: 'short' }),
    pm25: d.pm25
  })) || [];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        🏥 {tHealthImpact}
      </Typography>

      {/* Section A: Exposure Summary */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6}>
          <Card sx={{ borderTop: '4px solid #ff7e00' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>{tTodaysExposure}</Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, color: '#ff7e00' }}>{data?.current?.pm25 || '--'} μg/m³ <Typography variant="caption" sx={{ color: '#000' }}>PM2.5</Typography></Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>🟡 {tCategory} | {tAlertsToday}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card sx={{ borderTop: '4px solid #27ae60' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>{tWeeksExposure}</Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, color: '#27ae60' }}>{data?.current?.pm10 || '--'} μg/m³ <Typography variant="caption" sx={{ color: '#000' }}>PM10</Typography></Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>🟢 {tBelowAvg}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Section B & F: Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, height: 350 }}>
            <Typography variant="h6" color="primary" gutterBottom>📈 {tPersonalExposure}</Typography>
            <Divider sx={{ mb: 2 }} />
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={weeklyExposure}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip cursor={{ fill: '#f4f6f9' }} />
                <Bar dataKey="pm25" fill="#2e86c1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: 350 }}>
            <Typography variant="h6" color="primary" gutterBottom>📊 {tPollutantBreakdown}</Typography>
            <Divider sx={{ mb: 1 }} />
            <ResponsiveContainer width="100%" height="70%">
              <PieChart>
                <Pie data={pollutantBreakdown} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pollutantBreakdown.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Typography variant="caption" display="block" align="center" color="textSecondary">
              {tAboveAvg}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Section C: Risk Matrix */}
      <Typography variant="h6" color="primary" gutterBottom sx={{ mt: 4 }}>🏥 {tRiskMatrix}</Typography>
      <TableContainer component={Paper} sx={{ mb: 4 }}>
        <Table size="small">
          <TableHead sx={{ bgcolor: '#f4f6f9' }}>
            <TableRow>
              <TableCell>{tRiskLevel}</TableCell>
              <TableCell>{tSensitive}</TableCell>
              <TableCell>{tChildren}</TableCell>
              <TableCell>{tElderly}</TableCell>
              <TableCell>{tSports}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow><TableCell>🟢 {tGood}</TableCell><TableCell>{tSafe}</TableCell><TableCell>{tSafe}</TableCell><TableCell>{tSafe}</TableCell><TableCell>{tSafe}</TableCell></TableRow>
            <TableRow><TableCell>🟡 {tModerate}</TableCell><TableCell sx={{ color: 'warning.main' }}>{tCaution}</TableCell><TableCell>{tSafe}</TableCell><TableCell sx={{ color: 'warning.main' }}>{tCaution}</TableCell><TableCell>{tSafe}</TableCell></TableRow>
            <TableRow><TableCell>🟠 {tPoor}</TableCell><TableCell sx={{ color: 'error.main' }}>{tAvoid}</TableCell><TableCell sx={{ color: 'warning.main' }}>{tCaution}</TableCell><TableCell sx={{ color: 'error.main' }}>{tAvoid}</TableCell><TableCell sx={{ color: 'error.main' }}>{tAvoid}</TableCell></TableRow>
            <TableRow><TableCell>🔴 {tSevere}</TableCell><TableCell sx={{ color: 'error.main' }}>{tStayIndoors}</TableCell><TableCell sx={{ color: 'error.main' }}>{tStayIndoors}</TableCell><TableCell sx={{ color: 'error.main' }}>{tStayIndoors}</TableCell><TableCell sx={{ color: 'error.main' }}>{tAvoid}</TableCell></TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* Section D & E: Recommendations & Tips */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" color="primary" gutterBottom>📋 {tDailyRecs}</Typography>
            <Divider sx={{ mb: 1 }} />
            <List dense>
              <ListItem><ListItemText primary={`6:00 AM - 8:00 AM (🟢 ${tGood})`} secondary={tWalkJog} /></ListItem>
              <ListItem><ListItemText primary={`8:00 AM - 12:00 PM (🟡 ${tModerate})`} secondary={tLimitSports} /></ListItem>
              <ListItem><ListItemText primary={`12:00 PM - 4:00 PM (🟠 ${tPoor})`} secondary={tAvoidOutdoor} /></ListItem>
              <ListItem><ListItemText primary={`4:00 PM - 6:00 PM (🟡 ${tModerate})`} secondary={tShortWalks} /></ListItem>
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" color="primary" gutterBottom>💊 {tTipsAlerts}</Typography>
            <Divider sx={{ mb: 1 }} />
            <List>
              <ListItem>
                <ListItemIcon><HealthAndSafety color="primary" /></ListItemIcon>
                <ListItemText primary={tTip1} />
              </ListItem>
              <ListItem>
                <ListItemIcon><DirectionsRun color="warning" /></ListItemIcon>
                <ListItemText primary={tTip2} />
              </ListItem>
              <ListItem>
                <ListItemIcon><MedicalServices color="error" /></ListItemIcon>
                <ListItemText primary={tTip3} />
              </ListItem>
              <ListItem>
                <ListItemIcon><Favorite color="success" /></ListItemIcon>
                <ListItemText primary={tTip4} />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
