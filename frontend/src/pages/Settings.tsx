import { Box, Typography, Card, CardContent, Divider, Button, Switch, FormControlLabel, FormGroup, Grid } from '@mui/material';
import { Lock } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from '../hooks/useTranslation';

export default function Settings() {
  const { logout } = useAuth();

  const tNotifPrefs = useTranslation("🔔 Notification Preferences");
  const tPush = useTranslation("Push Notifications");
  const tEmailAlerts = useTranslation("Email Alerts");
  const tSmsAlerts = useTranslation("SMS Alerts");
  const tSavePrefs = useTranslation("Save Preferences");

  const tAccountActions = useTranslation("🔐 Account Actions");
  const tChangePwd = useTranslation("Change Password");
  const tLogout = useTranslation("Logout");
  const tDangerZone = useTranslation("Danger Zone");
  const tDeleteAcc = useTranslation("Delete Account");

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 4, letterSpacing: '-0.025em' }}>
        Settings
      </Typography>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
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
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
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
      </Grid>
    </Box>
  );
}
