import { useState } from 'react';
import { Box, Typography, TextField, Button, Paper, Checkbox, FormControlLabel, Divider, IconButton, InputAdornment } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Visibility, VisibilityOff, Google, Facebook, Apple } from '@mui/icons-material';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 2 }}>
      <Paper sx={{ p: 4, width: '100%', maxWidth: 450, borderRadius: 2, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 1 }}>🌍 AirQualityAI</Typography>
          <Typography variant="body2" color="textSecondary">Environmental Intelligence Platform</Typography>
        </Box>

        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>Welcome Back</Typography>
        
        {error && (
          <Typography color="error" variant="body2" sx={{ mb: 2, p: 1, bgcolor: '#fdf2f1', borderRadius: 1 }}>
            {error}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email Address"
            variant="outlined"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            variant="outlined"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }
            }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, mb: 2 }}>
            <FormControlLabel control={<Checkbox size="small" />} label={<Typography variant="body2">Remember Me</Typography>} />
            <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', fontWeight: 500 }}>Forgot Password?</Typography>
          </Box>

          <Button type="submit" fullWidth variant="contained" color="primary" size="large" sx={{ py: 1.5, mb: 1 }} disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>

          <Typography align="center" variant="caption" display="block" color="textSecondary" sx={{ mb: 3 }}>
            Demo credentials note: any email/password works
          </Typography>

          <Divider sx={{ mb: 3 }}><Typography variant="body2" color="textSecondary">or continue with</Typography></Divider>

          <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
            <Button fullWidth variant="outlined" startIcon={<Google />} sx={{ color: '#db4437', borderColor: '#db4437' }}>Google</Button>
            <Button fullWidth variant="outlined" startIcon={<Facebook />} sx={{ color: '#4267B2', borderColor: '#4267B2' }}>Facebook</Button>
            <Button fullWidth variant="outlined" startIcon={<Apple />} sx={{ color: '#000', borderColor: '#000' }}>Apple</Button>
          </Box>

          <Typography align="center" variant="body2">
            Don't have an account? <Link to="/register" style={{ color: '#2e86c1', textDecoration: 'none', fontWeight: 600 }}>Sign Up</Link>
          </Typography>
        </form>
      </Paper>
    </Box>
  );
}
