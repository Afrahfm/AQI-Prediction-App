import { useState, useContext, useEffect } from 'react';
import { Box, Typography, TextField, Button, Paper, Checkbox, FormControlLabel, Divider, Grid, MenuItem, FormGroup, FormControl, Select } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LanguageContext, LANGUAGES } from '../context/LanguageContext';
import { motion } from 'framer-motion';

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();
  const { language, setLanguage } = useContext(LanguageContext);
  
  // State for all required fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    language: language,
    healthSensitivity: 'medium',
    ageGroup: 'adult',
    conditions: [] as string[]
  });

  // Sync form language with context if it changes from top selector
  useEffect(() => {
    setFormData(prev => ({ ...prev, language }));
  }, [language]);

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
      // Set the globally preferred language to what they chose during registration
      setLanguage(formData.language);
      navigate('/dashboard'); // Changed to dashboard per requirements
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', p: 2 }}>
      
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ width: '100%', maxWidth: 700 }}
      >
        <Paper sx={{ p: { xs: 3, sm: 4 }, width: '100%', borderRadius: 3, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}>
          
          {/* Top right language selector integrated into the card for better mobile view */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <FormControl size="small" variant="outlined">
              <Select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setFormData(prev => ({ ...prev, language: e.target.value }));
                }}
                sx={{ bgcolor: 'background.paper', borderRadius: 2, minWidth: 120, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
              >
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>{lang.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 800, mb: 1 }}>🌱 AirQualityAI</Typography>
            </motion.div>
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
                <TextField select fullWidth label="Preferred Language" required value={formData.language} onChange={e => {
                  setFormData({...formData, language: e.target.value});
                  setLanguage(e.target.value);
                }}>
                  {LANGUAGES.map((lang) => (
                    <MenuItem key={lang.code} value={lang.code}>{lang.name}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Location (City/Area)" variant="outlined" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Password" type="password" variant="outlined" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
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

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button type="submit" fullWidth variant="contained" color="primary" size="large" sx={{ py: 1.5, mb: 3, borderRadius: 2, fontWeight: 600 }} disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Sign Up'}
              </Button>
            </motion.div>

            <Typography align="center" variant="body2">
              Already have an account? <Link to="/login" style={{ color: '#2e86c1', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
            </Typography>
          </form>
        </Paper>
      </motion.div>
    </Box>
  );
}
