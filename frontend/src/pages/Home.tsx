import { Box, Typography, CircularProgress, Button, Card, CardContent, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { Grid } from '@mui/material';
import { Warning, DirectionsCar, LocationOn, Cloud, OnlinePrediction, Notifications, PictureAsPdf, TextSnippet, Email } from '@mui/icons-material';
import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import api from '../services/api';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';
import { StatCard, PollutantCard, WeatherDetailedCard, PredictionAICard } from '../components/dashboard/DashboardWidgets';
import { ReportTemplate } from '../components/dashboard/ReportTemplate';
import { useTranslation } from '../hooks/useTranslation';

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [downloadAnchorEl, setDownloadAnchorEl] = useState<null | HTMLElement>(null);
  const openDownloadMenu = Boolean(downloadAnchorEl);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  
  const [searchParams] = useSearchParams();
  const searchLocation = searchParams.get('location');
  const locationName = searchLocation || user?.location || 'Mumbai';

  const tDashboardOverview = useTranslation("Dashboard Overview");
  const tAerisIntelligenceFor = useTranslation("AERIS Intelligence for");
  const tDownloadReport = useTranslation("Download Report");
  const tDownloadPDF = useTranslation("Download PDF");
  const tDownloadText = useTranslation("Download Text");
  const tShareInsights = useTranslation("Share Insights");
  const tCurrentAQI = useTranslation("Current AQI");
  const tPredictionAccuracy = useTranslation("Prediction Accuracy");
  const tHealthRisk = useTranslation("Health Risk");
  const tActiveAlerts = useTranslation("Active Alerts");
  const tHealthRecommendations = useTranslation("Health Recommendations");
  const tSmartRouteAvailable = useTranslation("Smart Route Available");
  const tWeFoundRoute = useTranslation("We found a route with 45% less pollution exposure.");
  const tSource = useTranslation("Source");
  const tDestination = useTranslation("Destination");
  const tPlanCleanRoute = useTranslation("Plan Clean Route");
  const tViewMap = useTranslation("View Map");
  const tPollutantBreakdown = useTranslation("Pollutant Breakdown");
  const tModerate = useTranslation("Moderate");
  const tSatisfactory = useTranslation("Satisfactory");
  const tGood = useTranslation("Good");
  const tMaskRequired = useTranslation("Mask Required");
  const tMaskOptional = useTranslation("Mask Optional");
  const tReduceExercise = useTranslation("Reduce Exercise");
  const tStayHydrated = useTranslation("Stay Hydrated");
  const tCloseWindows = useTranslation("Close Windows");
  const tHome = useTranslation("HOME");
  const tWork = useTranslation("WORK");

  useEffect(() => {
    let isMounted = true;
    const fetchAQI = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/aqi/current?lat=19.0760&lng=72.8777`); // Mumbai default
        if (isMounted) setData(response.data);
      } catch (error) {
        console.error('Error fetching AQI:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchAQI();
    return () => { isMounted = false; };
  }, [locationName]);

  const currentAqi = data?.current?.aqi || 65;
  const rawHealthAdvisory = data?.ai_enhanced?.health_advisory || "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.";
  const tHealthAdvisory = useTranslation(rawHealthAdvisory);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress size={60} thickness={4} sx={{ color: 'primary.main' }} />
      </Box>
    );
  }

  // Mock Pollutant Data for Mini Charts
  const generateMockTrend = (base: number) => Array.from({length: 12}, (_, i) => ({ val: base + Math.sin(i)*10 + Math.random()*5 }));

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
Prediction Accuracy: 94.2%

-- Health Recommendations --
${healthAdvisory}

-- Predictions --
Today's AQI: ${currentAqi}
Tomorrow's AQI: ${currentAqi > 100 ? currentAqi - 15 : currentAqi + 5}

-- Route Recommendation --
Found a route with 45% less pollution exposure from Home to Work.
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
    <Box ref={dashboardRef} sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1600, mx: 'auto', overflowX: 'hidden' }}>
      
      {/* Hidden Report Template for PDF Export */}
      <Box sx={{ position: 'absolute', top: -9999, left: -9999, zIndex: -1 }}>
        <ReportTemplate 
          ref={reportRef} 
          locationName={locationName} 
          currentAqi={currentAqi} 
          healthAdvisory={tHealthAdvisory} 
        />
      </Box>

      {/* Dashboard Header */}
      <motion.div className="animate-fade" style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <Box>
          <Typography variant="h2" sx={{ color: 'text.primary', mb: 1 }}>
            {tDashboardOverview}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOn fontSize="small" /> {tAerisIntelligenceFor} <Box component="span" sx={{ fontWeight: 700, color: 'primary.main' }}>{locationName}</Box>
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" color="primary" sx={{ bgcolor: 'background.paper' }} onClick={handleDownloadClick}>{tDownloadReport}</Button>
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
              <ListItemText>{tDownloadPDF}</ListItemText>
            </MenuItem>
            <MenuItem onClick={handleDownloadText}>
              <ListItemIcon><TextSnippet fontSize="small" color="primary" /></ListItemIcon>
              <ListItemText>{tDownloadText}</ListItemText>
            </MenuItem>
          </Menu>
          <Button variant="contained" color="primary" startIcon={<Email />} onClick={handleShareInsights}>{tShareInsights}</Button>
        </Box>
      </motion.div>

      {/* Top Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <StatCard title={tCurrentAQI} value={currentAqi} icon={<Cloud />} trend="up" trendValue="12%" color="#1E88E5" delay={0.1} />
        <StatCard title={tPredictionAccuracy} value="94.2%" icon={<OnlinePrediction />} trend="up" trendValue="1.5%" color="#00C853" delay={0.2} />
        <StatCard title={tHealthRisk} value={tModerate} icon={<Warning />} color="#F9A825" delay={0.3} />
        <StatCard title={tActiveAlerts} value="2" icon={<Notifications />} color="#EF4444" delay={0.4} />
      </Grid>

      {/* Second Section: AI & Weather */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <PredictionAICard aqi={currentAqi} delay={0.5} />
        <WeatherDetailedCard data={data?.weather} delay={0.6} />
      </Grid>

      {/* Health & Smart Route */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, lg: 6 }} component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
           <Card className="hover-lift" sx={{ height: '100%', borderLeft: '4px solid', borderLeftColor: currentAqi > 100 ? '#F9A825' : '#00C853' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Warning color={currentAqi > 100 ? "warning" : "success"} /> {tHealthRecommendations}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
                {tHealthAdvisory}
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6, sm: 3 }}><Box sx={{ p: 1.5, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}><Typography variant="h4" sx={{ mb: 1 }}>😷</Typography><Typography variant="caption" sx={{ fontWeight: 700 }}>{currentAqi > 100 ? tMaskRequired : tMaskOptional}</Typography></Box></Grid>
                <Grid size={{ xs: 6, sm: 3 }}><Box sx={{ p: 1.5, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}><Typography variant="h4" sx={{ mb: 1 }}>🏃</Typography><Typography variant="caption" sx={{ fontWeight: 700 }}>{tReduceExercise}</Typography></Box></Grid>
                <Grid size={{ xs: 6, sm: 3 }}><Box sx={{ p: 1.5, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}><Typography variant="h4" sx={{ mb: 1 }}>💧</Typography><Typography variant="caption" sx={{ fontWeight: 700 }}>{tStayHydrated}</Typography></Box></Grid>
                <Grid size={{ xs: 6, sm: 3 }}><Box sx={{ p: 1.5, bgcolor: 'background.default', borderRadius: 2, textAlign: 'center' }}><Typography variant="h4" sx={{ mb: 1 }}>🪟</Typography><Typography variant="caption" sx={{ fontWeight: 700 }}>{tCloseWindows}</Typography></Box></Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }} component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Card className="hover-lift" sx={{ height: '100%', bgcolor: 'primary.main', backgroundImage: 'linear-gradient(135deg, #1E88E5 0%, #1565C0 100%)', color: 'white' }}>
            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <DirectionsCar sx={{ color: '#42A5F5' }} /> {tSmartRouteAvailable}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 3 }}>
                {tWeFoundRoute}
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', display: 'block', mb: 0.5 }}>{tSource}</Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{tHome}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,0.3)' }}>→</Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', display: 'block', mb: 0.5 }}>{tDestination}</Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{tWork}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, mt: 'auto' }}>
                <Button variant="contained" color="secondary" onClick={() => {
                  const text = `Current AQI: ${currentAqi} in ${locationName}. ${tHealthAdvisory}`;
                  if (navigator.share) {
                    navigator.share({ title: 'AERIS Insights', text });
                  }
                }} sx={{ py: 1.5 }}>{tPlanCleanRoute}</Button>
                <Button variant="outlined" fullWidth onClick={() => navigate('/map')} sx={{ py: 1.5, borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>{tViewMap}</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Pollutant Cards */}
      <Typography variant="h3" sx={{ mb: 3, mt: 6, fontWeight: 800 }}>{tPollutantBreakdown}</Typography>
      <Grid container spacing={3}>
        <PollutantCard name="PM2.5" value="45" unit="µg/m³" status={tModerate} trend="up" percentage="12" color="#F9A825" data={generateMockTrend(45)} delay={0.9} />
        <PollutantCard name="PM10" value="82" unit="µg/m³" status={tSatisfactory} trend="down" percentage="5" color="#00C853" data={generateMockTrend(82)} delay={1.0} />
        <PollutantCard name="NO2" value="28" unit="µg/m³" status={tGood} trend="down" percentage="2" color="#00C853" data={generateMockTrend(28)} delay={1.1} />
        <PollutantCard name="SO2" value="14" unit="µg/m³" status={tGood} trend="up" percentage="1" color="#00C853" data={generateMockTrend(14)} delay={1.2} />
        <PollutantCard name="CO" value="0.5" unit="mg/m³" status={tGood} trend="down" percentage="8" color="#00C853" data={generateMockTrend(0.5)} delay={1.3} />
        <PollutantCard name="O3" value="35" unit="µg/m³" status={tGood} trend="up" percentage="4" color="#00C853" data={generateMockTrend(35)} delay={1.4} />
      </Grid>
      
      {/* Simple Footer */}
      <Box sx={{ mt: 8, py: 4, borderTop: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', color: 'text.secondary' }}>
        <Typography variant="caption" sx={{ fontWeight: 600 }}>AERIS UI © 2026. All rights reserved.</Typography>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Typography variant="caption" sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>API Status: Online</Typography>
          <Typography variant="caption" sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>Documentation</Typography>
          <Typography variant="caption" sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>v2.4.1</Typography>
        </Box>
      </Box>

    </Box>
  );
}
