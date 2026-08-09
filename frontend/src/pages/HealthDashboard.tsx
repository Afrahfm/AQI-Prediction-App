import { Box, Typography, Grid, Card, CardContent, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, List, ListItem, ListItemIcon, ListItemText, Button, Menu, MenuItem } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DirectionsRun, HealthAndSafety, MedicalServices, Favorite, PictureAsPdf, TextSnippet, Email } from '@mui/icons-material';
import { useState, useEffect, useRef } from 'react';
import api from '../services/api';

const COLORS = ['#e67e22', '#2e86c1', '#f1c40f', '#27ae60', '#8e44ad'];

import { useTranslation } from '../hooks/useTranslation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ReportTemplate } from '../components/dashboard/ReportTemplate';
import { useAuth } from '../hooks/useAuth';

export default function HealthDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  
  const [downloadAnchorEl, setDownloadAnchorEl] = useState<null | HTMLElement>(null);
  const openDownloadMenu = Boolean(downloadAnchorEl);
  const reportRef = useRef<HTMLDivElement>(null);
  const locationName = user?.location || 'Mumbai';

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

  const tAboveAvg = useTranslation("PM2.5 is currently 12% above your historical average.");
  const tCategory = useTranslation(data?.current?.category || 'Unknown');
  const tInsights = useTranslation("Personalized environmental health insights and exposure tracking");
  const tPrimaryRec = useTranslation("PRIMARY RECOMMENDATION");
  const tWearMask = useTranslation("Wear N95 Mask Outdoors");
  const tDueToElevated = useTranslation("Due to elevated PM2.5 levels, it is highly recommended to wear a mask and avoid strenuous outdoor activities today.");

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

  const currentAqi = data?.current?.aqi || data?.current?.pm25 || 65;
  const healthAdvisory = data?.ai_enhanced?.health_advisory || "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.";

  const handleDownloadClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setDownloadAnchorEl(event.currentTarget);
  };

  const handleDownloadClose = () => {
    setDownloadAnchorEl(null);
  };

  const handleDownloadText = () => {
    handleDownloadClose();
    const textContent = `
AERIS Intelligence Report - ${locationName}
Generated on: ${new Date().toLocaleString()}

-- Current Status --
AQI: ${currentAqi}
Health Risk: Moderate

-- Health Recommendations --
${healthAdvisory}
`;
    const blob = new Blob([textContent.trim()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AERIS_Report_${locationName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPDF = async () => {
    handleDownloadClose();
    if (!reportRef.current) return;
    
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`AERIS_Report_${locationName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  const handleShareInsights = () => {
    const subject = `AERIS AQI Insights for ${locationName}`;
    const body = `Hi,\n\nHere are the latest air quality insights for ${locationName}:\n\n- Current AQI: ${currentAqi}\n- Health Risk: Moderate\n- ${healthAdvisory}\n\nCheck out the AERIS dashboard for more details and smart routing!\n\nBest,\nAERIS Intelligence`;
    const authUser = user?.email || '';
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&authuser=${encodeURIComponent(authUser)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      
      {/* Hidden Report Template */}
      <Box sx={{ position: 'absolute', top: -9999, left: -9999, zIndex: -1 }}>
        <ReportTemplate 
          ref={reportRef} 
          locationName={locationName} 
          currentAqi={currentAqi} 
          healthAdvisory={healthAdvisory} 
        />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', mb: 4 }}>
        <Box>
          <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.025em' }}>
            {tHealthImpact}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
            {tInsights}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
          <Button variant="outlined" color="primary" sx={{ bgcolor: 'background.paper' }} onClick={handleDownloadClick}>Download Report</Button>
          <Menu
            anchorEl={downloadAnchorEl}
            open={openDownloadMenu}
            onClose={handleDownloadClose}
            slotProps={{
              paper: {
                elevation: 3,
                sx: { mt: 1, minWidth: 180, borderRadius: 2 }
              }
            }}
          >
            <MenuItem onClick={handleDownloadPDF}>
              <ListItemIcon><PictureAsPdf fontSize="small" color="error" /></ListItemIcon>
              <ListItemText>Download PDF</ListItemText>
            </MenuItem>
            <MenuItem onClick={handleDownloadText}>
              <ListItemIcon><TextSnippet fontSize="small" color="primary" /></ListItemIcon>
              <ListItemText>Download Text</ListItemText>
            </MenuItem>
          </Menu>
          <Button variant="contained" color="primary" startIcon={<Email />} onClick={handleShareInsights}>Share Insights</Button>
        </Box>
      </Box>

      {/* Section A: Exposure Summary KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ height: 4, width: '100%', bgcolor: '#f59e0b' }} />
            <CardContent sx={{ p: 3, flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary" variant="subtitle2" sx={{ letterSpacing: '0.05em' }}>
                  {tTodaysExposure}
                </Typography>
                <Box sx={{ p: 0.5, borderRadius: 1.5, bgcolor: '#f59e0b15', color: '#f59e0b' }}>
                  <HealthAndSafety fontSize="small" />
                </Box>
              </Box>
              <Typography variant="h2" sx={{ fontWeight: 800, mb: 1, color: 'text.primary' }}>
                {data?.current?.pm25 || '--'} <Typography component="span" variant="h6" color="text.secondary">μg/m³</Typography>
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ px: 1, py: 0.25, borderRadius: 1, bgcolor: '#fef3c7', color: '#d97706', fontSize: '0.75rem', fontWeight: 700 }}>
                  {tCategory}
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>{tAlertsToday}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ height: 4, width: '100%', bgcolor: '#10b981' }} />
            <CardContent sx={{ p: 3, flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary" variant="subtitle2" sx={{ letterSpacing: '0.05em' }}>
                  {tWeeksExposure}
                </Typography>
                <Box sx={{ p: 0.5, borderRadius: 1.5, bgcolor: '#10b98115', color: '#10b981' }}>
                  <DirectionsRun fontSize="small" />
                </Box>
              </Box>
              <Typography variant="h2" sx={{ fontWeight: 800, mb: 1, color: 'text.primary' }}>
                {data?.current?.pm10 || '--'} <Typography component="span" variant="h6" color="text.secondary">μg/m³</Typography>
              </Typography>
              <Typography variant="caption" color="success.main" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <span style={{ fontSize: '1rem' }}>↓</span> 12% below average
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid size={{ xs: 12, sm: 12, md: 4 }}>
          <Card sx={{ height: '100%', bgcolor: 'primary.main', color: 'primary.contrastText', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.1)' }}>
                  <MedicalServices />
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ opacity: 0.8, letterSpacing: '0.05em' }}>{tPrimaryRec}</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{tWearMask}</Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.6 }}>
                {tDueToElevated}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Section B & F: Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: 420 }}>
            <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>{tPersonalExposure}</Typography>
              <Box sx={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyExposure} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.04)' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                    <Bar dataKey="pm25" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: 420 }}>
            <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>{tPollutantBreakdown}</Typography>
              <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pollutantBreakdown} innerRadius={70} outerRadius={90} paddingAngle={2} dataKey="value" stroke="none">
                      {pollutantBreakdown.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, mt: 2 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, lineHeight: 1.5, display: 'block', textAlign: 'center' }}>
                  {tAboveAvg}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Section C: Risk Matrix */}
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>{tRiskMatrix}</Typography>
      <TableContainer component={Card} sx={{ mb: 4, overflow: 'hidden' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'background.default' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tRiskLevel}</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tSensitive}</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tChildren}</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tElderly}</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>{tSports}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[
              { level: `🟢 ${tGood}`, cells: [tSafe, tSafe, tSafe, tSafe], color: 'success' },
              { level: `🟡 ${tModerate}`, cells: [tCaution, tSafe, tCaution, tSafe], color: 'warning' },
              { level: `🟠 ${tPoor}`, cells: [tAvoid, tCaution, tAvoid, tAvoid], color: 'error' },
              { level: `🔴 ${tSevere}`, cells: [tStayIndoors, tStayIndoors, tStayIndoors, tAvoid], color: 'error' }
            ].map((row, idx) => (
              <TableRow key={idx} sx={{ '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }, transition: 'background-color 0.2s' }}>
                <TableCell sx={{ fontWeight: 600 }}>{row.level}</TableCell>
                {row.cells.map((cell, cidx) => (
                  <TableCell key={cidx} sx={{ 
                    color: cell === tSafe ? 'success.main' : cell === tCaution ? 'warning.main' : 'error.main',
                    fontWeight: 600
                  }}>
                    {cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Section D & E: Recommendations & Tips */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>{tDailyRecs}</Typography>
              <List sx={{ p: 0 }}>
                {[
                  { time: `6:00 AM - 8:00 AM`, level: `🟢 ${tGood}`, rec: tWalkJog },
                  { time: `8:00 AM - 12:00 PM`, level: `🟡 ${tModerate}`, rec: tLimitSports },
                  { time: `12:00 PM - 4:00 PM`, level: `🟠 ${tPoor}`, rec: tAvoidOutdoor },
                  { time: `4:00 PM - 6:00 PM`, level: `🟡 ${tModerate}`, rec: tShortWalks }
                ].map((item, idx) => (
                  <ListItem key={idx} sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                    <ListItemText 
                      primary={<Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}><Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{item.time}</Typography><Typography variant="caption" sx={{ fontWeight: 700 }}>{item.level}</Typography></Box>} 
                      secondary={<Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>{item.rec}</Typography>} 
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>{tTipsAlerts}</Typography>
              <List sx={{ p: 0 }}>
                {[
                  { icon: <HealthAndSafety color="primary" />, text: tTip1 },
                  { icon: <DirectionsRun color="warning" />, text: tTip2 },
                  { icon: <MedicalServices color="error" />, text: tTip3 },
                  { icon: <Favorite color="success" />, text: tTip4 }
                ].map((tip, idx) => (
                  <ListItem key={idx} sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>{tip.icon}</ListItemIcon>
                    <ListItemText primary={<Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>{tip.text}</Typography>} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
