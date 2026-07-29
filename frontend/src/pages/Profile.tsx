import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid, Avatar, Button, Divider, List, ListItem, ListItemText, ListItemIcon, Switch, FormControlLabel, RadioGroup, Radio, Checkbox, FormGroup, Select, MenuItem, FormControl, InputLabel, TextField, IconButton } from '@mui/material';
import { Star, Delete, Lock, LocationOn } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from '../hooks/useTranslation';

export default function Profile() {
  const { user, updateProfile, updateHealthProfile, logout } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isHealthSaving, setIsHealthSaving] = useState(false);
  
  // Local state for forms pre-filled with user data
  const [personalInfo, setPersonalInfo] = useState({
    name: '', email: '', phone: '', location: ''
  });
  
  const [healthInfo, setHealthInfo] = useState({
    healthSensitivity: 'medium', ageGroup: 'adult', conditions: [] as string[]
  });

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

  const tAppPrefs = useTranslation("🎨 App Preferences");
  const tTheme = useTranslation("Theme");
  const tLight = useTranslation("☀️ Light");
  const tDark = useTranslation("🌙 Dark");
  const tSystem = useTranslation("🔄 System");
  const tLanguage = useTranslation("Language");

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
    }
  }, [user]);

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

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 3 }}>
        {tUserProfile}
      </Typography>

      <Grid container spacing={3}>
        {/* Left Column */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar sx={{ width: 100, height: 100, mb: 2, bgcolor: 'primary.main', fontSize: '2.5rem' }}>
              {personalInfo.name.charAt(0)}
            </Avatar>
            <TextField fullWidth label={tName} size="small" margin="dense" value={personalInfo.name} onChange={e => setPersonalInfo({...personalInfo, name: e.target.value})} />
            <TextField fullWidth label={tEmail} size="small" margin="dense" value={personalInfo.email} onChange={e => setPersonalInfo({...personalInfo, email: e.target.value})} />
            <TextField fullWidth label={tPhone} size="small" margin="dense" value={personalInfo.phone} onChange={e => setPersonalInfo({...personalInfo, phone: e.target.value})} />
            <TextField fullWidth label={tLocation} size="small" margin="dense" value={personalInfo.location} onChange={e => setPersonalInfo({...personalInfo, location: e.target.value})} sx={{ mb: 2 }} />
            
            <Button variant="contained" fullWidth onClick={savePersonalInfo} disabled={isSaving}>
              {isSaving ? tSaving : tSaveChanges}
            </Button>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>{tPersonalStats}</Typography>
            <Divider sx={{ mb: 2 }} />
            <List dense>
              <ListItem disablePadding><ListItemText primary={tTotalTrips} secondary="45" /></ListItem>
              <ListItem disablePadding><ListItemText primary={tAvgExposure} secondary="78 μg/m³ PM2.5" /></ListItem>
              <ListItem disablePadding><ListItemText primary={tMostPolluted} secondary="Andheri - Dadar (AQI: 120)" /></ListItem>
              <ListItem disablePadding><ListItemText primary={tLeastPolluted} secondary="Juhu - Bandra (AQI: 55)" /></ListItem>
              <ListItem disablePadding><ListItemText primary={tAlertsAck} secondary="28 / 25" /></ListItem>
            </List>
            <Button variant="text" fullWidth sx={{ mt: 1 }}>{tViewReport}</Button>
          </Paper>
        </Grid>

        {/* Middle Column */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>{tHealthProfile}</Typography>
            <Divider sx={{ mb: 2 }} />
            
            <Typography variant="subtitle2" gutterBottom>{tHealthSensitivity}</Typography>
            <RadioGroup row value={healthInfo.healthSensitivity} onChange={e => setHealthInfo({...healthInfo, healthSensitivity: e.target.value})} sx={{ mb: 2 }}>
              <FormControlLabel value="low" control={<Radio size="small" />} label={tLow} />
              <FormControlLabel value="medium" control={<Radio size="small" />} label={tMedium} />
              <FormControlLabel value="high" control={<Radio size="small" />} label={tHigh} />
            </RadioGroup>

            <Typography variant="subtitle2" gutterBottom>{tAgeGroup}</Typography>
            <RadioGroup row value={healthInfo.ageGroup} onChange={e => setHealthInfo({...healthInfo, ageGroup: e.target.value})} sx={{ mb: 2 }}>
              <FormControlLabel value="child" control={<Radio size="small" />} label={tChild} />
              <FormControlLabel value="adult" control={<Radio size="small" />} label={tAdult} />
              <FormControlLabel value="elderly" control={<Radio size="small" />} label={tElderly} />
            </RadioGroup>

            <Typography variant="subtitle2" gutterBottom>{tPreExist}</Typography>
            <FormGroup sx={{ mb: 3 }}>
              {['Asthma', 'Allergies', 'Heart Disease', 'Respiratory', 'Sensitive to Pollution', 'Lung Condition'].map(cond => (
                <FormControlLabel 
                  key={cond}
                  control={<Checkbox size="small" checked={healthInfo.conditions.includes(cond)} onChange={() => handleConditionToggle(cond)} />} 
                  label={cond} 
                />
              ))}
            </FormGroup>

            <Button variant="contained" color="primary" fullWidth onClick={saveHealthProfile} disabled={isHealthSaving}>
              {isHealthSaving ? tSaving : tSaveHealth}
            </Button>
          </Paper>
          
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>{tAccountActions}</Typography>
            <Divider sx={{ mb: 2 }} />
            <Button variant="outlined" fullWidth startIcon={<Lock />} sx={{ mb: 1 }}>{tChangePwd}</Button>
            <Button variant="outlined" fullWidth color="error" onClick={logout} sx={{ mb: 3 }}>{tLogout}</Button>
            <Typography variant="caption" color="error" display="block" align="center">{tDangerZone}</Typography>
            <Button variant="contained" fullWidth color="error" sx={{ mt: 1 }}>{tDeleteAcc}</Button>
          </Paper>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>{tFavLocs}</Typography>
            <Divider sx={{ mb: 1 }} />
            <List>
              <ListItem secondaryAction={<IconButton edge="end"><Delete /></IconButton>}>
                <ListItemIcon><Star sx={{ color: '#f1c40f' }} /></ListItemIcon>
                <ListItemText primary="Home: Andheri East" secondary="AQI: 45 🟢" />
              </ListItem>
              <ListItem secondaryAction={<IconButton edge="end"><Delete /></IconButton>}>
                <ListItemIcon><Star sx={{ color: '#f1c40f' }} /></ListItemIcon>
                <ListItemText primary="Work: BKC, Mumbai" secondary="AQI: 85 🟡" />
              </ListItem>
            </List>
            <Button variant="outlined" fullWidth startIcon={<LocationOn />}>{tAddLocation}</Button>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>{tNotifPrefs}</Typography>
            <Divider sx={{ mb: 2 }} />
            <FormGroup>
              <FormControlLabel control={<Switch defaultChecked />} label={tPush} />
              <FormControlLabel control={<Switch defaultChecked />} label={tEmailAlerts} />
              <FormControlLabel control={<Switch />} label={tSmsAlerts} />
            </FormGroup>
            <Button variant="contained" fullWidth sx={{ mt: 2 }}>{tSavePrefs}</Button>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>{tAppPrefs}</Typography>
            <Divider sx={{ mb: 2 }} />
            <FormControl fullWidth margin="dense" size="small">
              <InputLabel>{tTheme}</InputLabel>
              <Select defaultValue="light" label={tTheme}>
                <MenuItem value="light">{tLight}</MenuItem>
                <MenuItem value="dark">{tDark}</MenuItem>
                <MenuItem value="system">{tSystem}</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin="dense" size="small" sx={{ mt: 2 }}>
              <InputLabel>{tLanguage}</InputLabel>
              <Select defaultValue="en" label={tLanguage}>
                <MenuItem value="en">🇮🇳 English</MenuItem>
                <MenuItem value="hi">🇮🇳 Hindi</MenuItem>
              </Select>
            </FormControl>
            <Button variant="contained" fullWidth sx={{ mt: 2 }}>{tSavePrefs}</Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
