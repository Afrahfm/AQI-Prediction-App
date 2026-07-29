import { useState } from 'react';
import { Box, Typography, TextField, Button, Paper, Checkbox, FormControlLabel, Divider, Grid, MenuItem, FormGroup } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();
  
  // State for all required fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    healthSensitivity: 'medium',
    ageGroup: 'adult',
    conditions: [] as string[]
  });

  const handleConditionChange = (condition: string) => {
    setFormData(prev => {
      if (prev.conditions.includes(condition)) {
        return { ...prev, conditions: prev.conditions.filter(c => c !== condition) };
      }
      return { ...prev, conditions: [...prev.conditions, condition] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await register(formData);
      navigate('/dashboard'); // Changed to dashboard per requirements
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 2 }}>
      <Paper sx={{ p: 4, width: '100%', maxWidth: 700, borderRadius: 2, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mb: 1 }}>🌍 AirQualityAI</Typography>
          <Typography variant="body2" color="textSecondary">Create your Environmental Intelligence account</Typography>
        </Box>
        
        <form onSubmit={handleSubmit}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Step 1: Personal Information</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Full Name" variant="outlined" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email Address" type="email" variant="outlined" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone Number" variant="outlined" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Location (City/Area)" variant="outlined" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Password" type="password" variant="outlined" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Confirm Password" type="password" variant="outlined" required />
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 3 }} />
          
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Step 2: Health Profile</Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField select fullWidth label="Health Sensitivity Level" required value={formData.healthSensitivity} onChange={e => setFormData({...formData, healthSensitivity: e.target.value})}>
                <MenuItem value="low">Low</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="high">High</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField select fullWidth label="Age Group" required value={formData.ageGroup} onChange={e => setFormData({...formData, ageGroup: e.target.value})}>
                <MenuItem value="child">Child</MenuItem>
                <MenuItem value="adult">Adult</MenuItem>
                <MenuItem value="elderly">Elderly</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" gutterBottom>Pre-existing Conditions (Select all that apply):</Typography>
              <FormGroup row>
                {['Asthma', 'Allergies', 'Heart Disease', 'Respiratory', 'Sensitive to Pollution', 'Lung Condition'].map(cond => (
                  <FormControlLabel 
                    key={cond} 
                    control={<Checkbox checked={formData.conditions.includes(cond)} onChange={() => handleConditionChange(cond)} size="small" />} 
                    label={<Typography variant="body2">{cond}</Typography>} 
                    sx={{ width: { xs: '50%', sm: '33%' } }}
                  />
                ))}
              </FormGroup>
            </Grid>
          </Grid>
          
          <Box sx={{ mt: 3, mb: 2 }}>
            <FormControlLabel 
              control={<Checkbox required size="small" />} 
              label={<Typography variant="body2">I agree to the Terms & Conditions</Typography>} 
            />
          </Box>

          <Button type="submit" fullWidth variant="contained" color="primary" size="large" sx={{ py: 1.5, mb: 3 }} disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </Button>

          <Typography align="center" variant="body2">
            Already have an account? <Link to="/login" style={{ color: '#2e86c1', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
          </Typography>
        </form>
      </Paper>
    </Box>
  );
}
