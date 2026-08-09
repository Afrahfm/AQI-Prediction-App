import { useState, useEffect } from 'react';
import { Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Typography } from '@mui/material';
import api from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

export default function PromotionAlert() {
  const [promotions, setPromotions] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    if (user && user.role !== 'admin') {
      fetchPromotions();
    }
  }, [user]);

  const fetchPromotions = async () => {
    try {
      const res = await api.get('/users/me/promotions');
      setPromotions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerify = async () => {
    if (!otp) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.post(`/users/promotions/${promotions[0].id}/verify`, { otp });
      // Update token and reload to apply new role
      localStorage.setItem('token', res.data.access_token);
      window.location.reload();
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  if (!promotions || promotions.length === 0) return null;

  return (
    <>
      <Alert 
        severity="info" 
        sx={{ mb: 2, borderRadius: 2 }}
        action={
          <Button color="inherit" size="small" onClick={() => setOpen(true)}>
            Accept Promotion
          </Button>
        }
      >
        You have been invited to become an Admin!
      </Alert>

      <Dialog open={open} onClose={() => !loading && setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Admin Promotion</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Please enter the 6-digit OTP sent to your email to accept the admin promotion.
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            fullWidth
            label="OTP Code"
            variant="outlined"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            disabled={loading}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpen(false)} disabled={loading}>Cancel</Button>
          <Button variant="contained" onClick={handleVerify} disabled={loading || !otp}>
            Verify & Accept
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
