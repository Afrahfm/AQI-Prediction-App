import { useState, useEffect } from 'react';
import { Box, Typography, Grid, Avatar, Button, Divider, List, ListItem, ListItemText, ListItemIcon, Switch, FormControlLabel, RadioGroup, Radio, Checkbox, FormGroup, TextField, IconButton, Card, CardContent, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Star, Delete, Lock, LocationOn } from '@mui/icons-material';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from '../hooks/useTranslation';

export default function Profile() {
  const { user, updateProfile, updateHealthProfile, logout } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isHealthSaving, setIsHealthSaving] = useState(false);
  
  const [feedback, setFeedback] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);
  
  const [locations, setLocations] = useState<any[]>([]);
  const [isAddLocOpen, setIsAddLocOpen] = useState(false);
  const [newLocName, setNewLocName] = useState("");
  
  // Local state for forms pre-filled with user data
  const [personalInfo, setPersonalInfo] = useState({
    name: '', email: '', phone: '', location: ''
  });
  
  const [healthInfo, setHealthInfo] = useState({
    healthSensitivity: 'medium', ageGroup: 'adult', conditions: [] as string[]
  });

  const tAsthma = useTranslation("Asthma");
  const tAllergies = useTranslation("Allergies");
  const tHeartDisease = useTranslation("Heart Disease");
  const tRespiratory = useTranslation("Respiratory");
  const tSensitiveToPollution = useTranslation("Sensitive to Pollution");
  const tLungCondition = useTranslation("Lung Condition");

  const conditionTranslations: Record<string, string> = {
    'Asthma': tAsthma,
    'Allergies': tAllergies,
    'Heart Disease': tHeartDisease,
    'Respiratory': tRespiratory,
    'Sensitive to Pollution': tSensitiveToPollution,
    'Lung Condition': tLungCondition
  };

  const tUserProfile = useTranslation("👤 User Profile & Settings");
  const tName = useTranslation("Name");
  const tEmail = useTranslation("Email");
  const tPhone = useTranslation("Phone");
  const tLocation = useTranslation("Location");
  const tSaveChanges = useTranslation("Save Changes");
  const tSaving = useTranslation("Saving...");
  
  const tPersonalStats = useTranslation("📊 Personal Statistics");
  const tTotalTrips = useTranslation("Total Trips Planned");
  const tAvgExposure = useTranslation("Average Exposure");
  const tMostPolluted = useTranslation("Most Polluted Route");
  const tLeastPolluted = useTranslation("Least Polluted Route");
  const tAlertsAck = useTranslation("Alerts Received / Ack");
  const tViewReport = useTranslation("View Full Report");
  
  const tHealthProfile = useTranslation("🏥 Health Profile");
  const tHealthSensitivity = useTranslation("Health Sensitivity");
  const tLow = useTranslation("Low");
  const tMedium = useTranslation("Medium");
  const tHigh = useTranslation("High");
  const tAgeGroup = useTranslation("Age Group");
  const tChild = useTranslation("Child");
  const tAdult = useTranslation("Adult");
  const tElderly = useTranslation("Elderly");
  const tPreExist = useTranslation("Pre-existing Conditions");
  const tSaveHealth = useTranslation("Save Health Profile");

  const tAccountActions = useTranslation("🔐 Account Actions");
  const tChangePwd = useTranslation("Change Password");
  const tLogout = useTranslation("Logout");
  const tDangerZone = useTranslation("Danger Zone");
  const tDeleteAcc = useTranslation("Delete Account");

  const tFavLocs = useTranslation("📍 Favorite Locations");
  const tAddLocation = useTranslation("Add Location");
  
  const tNotifPrefs = useTranslation("🔔 Notification Preferences");
  const tPush = useTranslation("Push Notifications");
  const tEmailAlerts = useTranslation("Email Alerts");
  const tSmsAlerts = useTranslation("SMS Alerts");
  const tSavePrefs = useTranslation("Save Preferences");

  // Mock data translations
  const tAvgExposureVal = useTranslation("78 μg/m³ PM2.5");
  const tMostPollutedVal = useTranslation("Andheri - Dadar (AQI: 120)");
  const tLeastPollutedVal = useTranslation("Juhu - Bandra (AQI: 55)");
  const tHomeAndheri = useTranslation("Home: Andheri East");
  const tWorkBkc = useTranslation("Work: BKC, Mumbai");
  const tManagePersonal = useTranslation("Manage your personal information, health preferences, and account settings");


  useEffect(() => {
    if (user) {
      setPersonalInfo({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        location: user.location || ''
      });
      setHealthInfo({
        healthSensitivity: user.healthSensitivity || 'medium',
        ageGroup: user.ageGroup || 'adult',
        conditions: user.conditions || []
      });
      fetchLocations();
    }
  }, [user]);

  const fetchLocations = async () => {
    try {
      const res = await api.get('/users/locations');
      setLocations(res.data);
    } catch (error) {
      console.error("Failed to fetch locations", error);
    }
  };

  const handleAddLocation = async () => {
    if (!newLocName.trim()) return;
    try {
      await api.post('/users/locations', { name: newLocName, lat: "", lng: "" });
      setNewLocName("");
      setIsAddLocOpen(false);
      fetchLocations();
    } catch (error) {
      console.error("Failed to add location", error);
    }
  };

  const handleDeleteLocation = async (id: number) => {
    try {
      await api.delete(`/users/locations/${id}`);
      fetchLocations();
    } catch (error) {
      console.error("Failed to delete location", error);
    }
  };

  const downloadFullReport = () => {
    if (!user) return;
    const content = `AQI PREDICTION APP - PERSONAL REPORT\n\nName: ${user.name}\nEmail: ${user.email}\nHealth Sensitivity: ${user.healthSensitivity}\nAge Group: ${user.ageGroup}\nConditions: ${user.conditions.join(', ')}\n\nPersonal Statistics:\nTotal Trips Planned: 45\nAverage Exposure: 78 μg/m³ PM2.5\nMost Polluted Route: Andheri - Dadar (AQI: 120)\nLeast Polluted Route: Juhu - Bandra (AQI: 55)\nAlerts Received/Ack: 28 / 25\n\nGenerated on: ${new Date().toLocaleString()}`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'personal_aqi_report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleConditionToggle = (cond: string) => {
    setHealthInfo(prev => ({
      ...prev,
      conditions: prev.conditions.includes(cond) 
        ? prev.conditions.filter(c => c !== cond)
        : [...prev.conditions, cond]
    }));
  };

  const savePersonalInfo = async () => {
    setIsSaving(true);
    await updateProfile(personalInfo);
    setIsSaving(false);
  };

  const saveHealthProfile = async () => {
    setIsHealthSaving(true);
    await updateHealthProfile(healthInfo);
    setIsHealthSaving(false);
  };

  const submitFeedback = async () => {
    if (!feedback.trim()) return;
    setIsSubmittingFeedback(true);
    try {
      await api.post('/feedback/', { message: feedback });
      setFeedback("");
      setFeedbackSuccess(true);
      setTimeout(() => setFeedbackSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to submit feedback", error);
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.025em' }}>
        {tUserProfile}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
        {tManagePersonal}
      </Typography>

      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar sx={{ width: 120, height: 120, mb: 3, bgcolor: 'primary.main', fontSize: '3rem', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
                {personalInfo.name.charAt(0) || 'U'}
              </Avatar>
              <TextField fullWidth label={tName} size="small" margin="normal" value={personalInfo.name} onChange={e => setPersonalInfo({...personalInfo, name: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label={tEmail} size="small" margin="normal" value={personalInfo.email} onChange={e => setPersonalInfo({...personalInfo, email: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label={tPhone} size="small" margin="normal" value={personalInfo.phone} onChange={e => setPersonalInfo({...personalInfo, phone: e.target.value})} sx={{ mb: 2 }} />
              <TextField fullWidth label={tLocation} size="small" margin="normal" value={personalInfo.location} onChange={e => setPersonalInfo({...personalInfo, location: e.target.value})} sx={{ mb: 3 }} />
              
              <Button variant="contained" fullWidth onClick={savePersonalInfo} disabled={isSaving} sx={{ py: 1.5, fontWeight: 700 }}>
                {isSaving ? tSaving : tSaveChanges}
              </Button>
            </CardContent>
          </Card>

          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tPersonalStats}</Typography>
              <List sx={{ p: 0 }}>
                <ListItem sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                  <ListItemText primary={<Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{tTotalTrips}</Typography>} secondary={<Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', mt: 0.5 }}>45</Typography>} disableTypography />
                </ListItem>
                <ListItem sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                  <ListItemText primary={<Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{tAvgExposure}</Typography>} secondary={<Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>{tAvgExposureVal}</Typography>} disableTypography />
                </ListItem>
                <ListItem sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                  <ListItemText primary={<Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{tMostPolluted}</Typography>} secondary={<Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5, color: 'error.main' }}>{tMostPollutedVal}</Typography>} disableTypography />
                </ListItem>
                <ListItem sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                  <ListItemText primary={<Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{tLeastPolluted}</Typography>} secondary={<Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5, color: 'success.main' }}>{tLeastPollutedVal}</Typography>} disableTypography />
                </ListItem>
                <ListItem sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                  <ListItemText primary={<Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{tAlertsAck}</Typography>} secondary={<Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', mt: 0.5 }}>28 / 25</Typography>} disableTypography />
                </ListItem>
              </List>
              <Button onClick={downloadFullReport} variant="outlined" color="primary" fullWidth sx={{ mt: 2, py: 1.5, fontWeight: 700 }}>{tViewReport}</Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Middle Column */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tHealthProfile}</Typography>
              
              <Box sx={{ p: 2.5, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.secondary' }}>{tHealthSensitivity}</Typography>
                <RadioGroup row value={healthInfo.healthSensitivity} onChange={e => setHealthInfo({...healthInfo, healthSensitivity: e.target.value})}>
                  <FormControlLabel value="low" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tLow}</Typography>} />
                  <FormControlLabel value="medium" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tMedium}</Typography>} />
                  <FormControlLabel value="high" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tHigh}</Typography>} />
                </RadioGroup>
              </Box>

              <Box sx={{ p: 2.5, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.secondary' }}>{tAgeGroup}</Typography>
                <RadioGroup row value={healthInfo.ageGroup} onChange={e => setHealthInfo({...healthInfo, ageGroup: e.target.value})}>
                  <FormControlLabel value="child" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tChild}</Typography>} />
                  <FormControlLabel value="adult" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tAdult}</Typography>} />
                  <FormControlLabel value="elderly" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tElderly}</Typography>} />
                </RadioGroup>
              </Box>

              <Box sx={{ p: 2.5, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.secondary' }}>{tPreExist}</Typography>
                <FormGroup>
                  {['Asthma', 'Allergies', 'Heart Disease', 'Respiratory', 'Sensitive to Pollution', 'Lung Condition'].map(cond => (
                    <FormControlLabel 
                      key={cond}
                      control={<Checkbox size="small" checked={healthInfo.conditions.includes(cond)} onChange={() => handleConditionToggle(cond)} />} 
                      label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{conditionTranslations[cond] || cond}</Typography>} 
                      sx={{ mb: 0.5 }}
                    />
                  ))}
                </FormGroup>
              </Box>

              <Button variant="contained" color="primary" fullWidth onClick={saveHealthProfile} disabled={isHealthSaving} sx={{ py: 1.5, fontWeight: 700 }}>
                {isHealthSaving ? tSaving : tSaveHealth}
              </Button>
            </CardContent>
          </Card>
          
          <Card sx={{ mb: 4, bgcolor: 'error.50', border: '1px solid', borderColor: 'error.200' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'error.main' }}>{tAccountActions}</Typography>
              <Button variant="outlined" fullWidth startIcon={<Lock />} sx={{ mb: 2, py: 1.5, fontWeight: 700, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }}>{tChangePwd}</Button>
              <Button variant="outlined" fullWidth color="error" onClick={logout} sx={{ mb: 4, py: 1.5, fontWeight: 700, bgcolor: 'white', '&:hover': { bgcolor: 'white' } }}>{tLogout}</Button>
              <Divider sx={{ mb: 3, borderColor: 'error.200' }} />
              <Typography variant="caption" color="error" sx={{ display: 'block', mb: 1, fontWeight: 700, letterSpacing: '0.05em' }}>{tDangerZone.toUpperCase()}</Typography>
              <Button variant="contained" fullWidth color="error" sx={{ py: 1.5, fontWeight: 700 }}>{tDeleteAcc}</Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tFavLocs}</Typography>
              <List sx={{ p: 0, mb: 3 }}>
                {locations.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>No favorite locations yet.</Typography>
                ) : (
                  locations.map((loc) => (
                    <ListItem key={loc.id} sx={{ px: 2, py: 1.5, mb: 1, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider' }} secondaryAction={<IconButton edge="end" color="error" onClick={() => handleDeleteLocation(loc.id)}><Delete /></IconButton>}>
                      <ListItemIcon sx={{ minWidth: 40 }}><Star sx={{ color: '#f59e0b' }} /></ListItemIcon>
                      <ListItemText primary={<Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{loc.name}</Typography>} disableTypography />
                    </ListItem>
                  ))
                )}
              </List>
              <Button variant="outlined" color="primary" fullWidth startIcon={<LocationOn />} onClick={() => setIsAddLocOpen(true)} sx={{ py: 1.5, fontWeight: 700 }}>{tAddLocation}</Button>
            </CardContent>
          </Card>

          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{tNotifPrefs}</Typography>
              <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 3 }}>
                <FormGroup>
                  <FormControlLabel control={<Switch defaultChecked color="primary" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tPush}</Typography>} sx={{ mb: 1 }} />
                  <FormControlLabel control={<Switch defaultChecked color="primary" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tEmailAlerts}</Typography>} sx={{ mb: 1 }} />
                  <FormControlLabel control={<Switch color="primary" />} label={<Typography variant="body2" sx={{ fontWeight: 600 }}>{tSmsAlerts}</Typography>} />
                </FormGroup>
              </Box>
              <Button variant="contained" fullWidth sx={{ py: 1.5, fontWeight: 700 }}>{tSavePrefs}</Button>
            </CardContent>
          </Card>

          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>Submit Feedback</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Help us improve AirQualityAI by sharing your thoughts or reporting issues.
              </Typography>
              <TextField 
                fullWidth 
                multiline 
                rows={4} 
                variant="outlined" 
                placeholder="Write your feedback here..." 
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button 
                variant="contained" 
                color="secondary" 
                fullWidth 
                onClick={submitFeedback} 
                disabled={isSubmittingFeedback || !feedback.trim()}
                sx={{ py: 1.5, fontWeight: 700 }}
              >
                {isSubmittingFeedback ? "Submitting..." : (feedbackSuccess ? "Sent Successfully!" : "Submit Feedback")}
              </Button>
            </CardContent>
          </Card>

        </Grid>
      </Grid>
      
      <Dialog open={isAddLocOpen} onClose={() => setIsAddLocOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Add Location</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Location Name"
            type="text"
            fullWidth
            variant="outlined"
            value={newLocName}
            onChange={(e) => setNewLocName(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setIsAddLocOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={handleAddLocation} variant="contained" color="primary">Add</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
